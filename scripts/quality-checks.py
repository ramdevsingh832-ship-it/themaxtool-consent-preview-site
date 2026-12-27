#!/usr/bin/env python3
"""Static quality and lightweight performance checks for TheMaxTool preview."""
# Keep the audit script in sync with the optimized social preview asset.
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import argparse
import posixpath
import re
import subprocess
import sys
import xml.etree.ElementTree as ET

parser_args = argparse.ArgumentParser(description="TheMaxTool static quality checks")
parser_args.add_argument("--mode", choices=("preview", "live"), default="preview")
MODE = parser_args.parse_args().mode
ROOT = Path(".")
errors = []
warnings = []
html_files = sorted(ROOT.glob("*.html"))
NOINDEX_PAGES = {"404.html", "contact-success.html", "age.html", "emi.html", "fd.html", "sip.html", "rd.html"}

class AuditParser(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.duplicates = set()
        self.refs = []
        self.robots = ""
        self.meta = {}
        self.canonical = ""
        self.jsonld = []
        self.in_jsonld = False
        self.jsonld_buffer = ""
        self.viewport = False
        self.images = []
        self.inline_script_bytes = 0
        self.inline_style_bytes = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        ident = a.get("id")
        if ident:
            if ident in self.ids:
                self.duplicates.add(ident)
            self.ids.add(ident)
        for key in ("href", "src"):
            value = a.get(key, "").strip()
            if value:
                self.refs.append(value)
        if tag.lower() == "meta":
            key = a.get("name", "").lower() or a.get("property", "").lower()
            if key and a.get("content"):
                self.meta[key] = a["content"].strip()
            if key == "robots":
                self.robots = a.get("content", "").lower().replace(" ", "")
            if key == "viewport":
                self.viewport = True
        if tag.lower() == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical = a.get("href", "").strip()
        if tag.lower() == "img":
            self.images.append(a)
        if tag.lower() == "script" and a.get("type", "").lower() == "application/ld+json":
            self.in_jsonld = True
            self.jsonld_buffer = ""

    def handle_data(self, data):
        if self.in_jsonld:
            self.jsonld_buffer += data

    def handle_endtag(self, tag):
        if tag.lower() == "script" and self.in_jsonld:
            self.jsonld.append(self.jsonld_buffer.strip())
            self.in_jsonld = False
            self.jsonld_buffer = ""

for file in html_files:
    source = file.read_text(encoding="utf-8")
    parser = AuditParser(file)
    try:
        parser.feed(source)
        parser.close()
    except Exception as exc:
        errors.append(f"{file}: HTML parse failed: {exc}")
        continue
    if parser.duplicates:
        errors.append(f"{file}: duplicate IDs: {', '.join(sorted(parser.duplicates))}")
    if MODE == "preview":
        if "noindex" not in parser.robots or "nofollow" not in parser.robots:
            errors.append(f"{file}: preview robots meta must include noindex,nofollow")
    else:
        expected_noindex = file.name in NOINDEX_PAGES
        if expected_noindex and ("noindex" not in parser.robots or "nofollow" not in parser.robots):
            errors.append(f"{file}: this 404/success/redirect page must remain noindex,nofollow")
        if not expected_noindex and parser.robots:
            errors.append(f"{file}: public page must not contain a robots noindex directive")
    if not parser.viewport:
        errors.append(f"{file}: missing mobile viewport meta")
    if file.name != "contact-success.html":
        if not parser.meta.get("description"):
            errors.append(f"{file}: missing meta description")
        if not parser.canonical:
            errors.append(f"{file}: missing canonical URL")
        elif not parser.canonical.startswith("https://themaxtool.com/"):
            errors.append(f"{file}: canonical must point to production domain")
    if MODE == "live" and file.name not in NOINDEX_PAGES:
        for social_key in ("og:image", "twitter:image"):
            social_url = parser.meta.get(social_key, "")
            if social_url and not social_url.startswith("https://themaxtool.com/"):
                errors.append(f"{file}: {social_key} must use the production domain")
    for block in parser.jsonld:
        try:
            json.loads(block)
        except json.JSONDecodeError as exc:
            errors.append(f"{file}: invalid JSON-LD: {exc}")
    for ref in parser.refs:
        if ref.startswith(("#", "//")) or re.match(r"^(https?:|mailto:|tel:|data:|javascript:)", ref, re.I) or "${" in ref:
            continue
        raw = unquote(urlsplit(ref).path)
        if not raw:
            continue
        target = posixpath.normpath(posixpath.join(file.parent.as_posix(), raw))
        if raw.startswith("/"):
            target = raw.lstrip("/")
        candidate = ROOT / target
        if target.endswith("/"):
            candidate = candidate / "index.html"
        if not candidate.exists():
            errors.append(f"{file}: missing local target {ref}")
    if len(source.encode("utf-8")) > 50000:
        warnings.append(f"{file}: HTML document exceeds 50 KB")
for asset in ROOT.iterdir():
    if asset.is_file() and asset.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp', '.svg'} and asset.stat().st_size > 500_000:
        warnings.append(f'{asset}: image asset is larger than 500 KB ({asset.stat().st_size:,} bytes)')

js = ROOT / "emi-tool.js"
if js.exists():
    result = subprocess.run(["node", "--check", str(js)], capture_output=True, text=True)
    if result.returncode:
        errors.append("emi-tool.js syntax error: " + (result.stderr.strip() or result.stdout.strip()))
    calculator_source = js.read_text(encoding="utf-8")
    required_guards = {
        "EMI": "totalPayable,totalInterest].every(Number.isFinite)",
        "SIP": "futureValue,invested,returns].every(Number.isFinite)",
        "FD": "maturity,interest].every(Number.isFinite)",
        "RD": "maturity,deposits,interest].every(Number.isFinite)",
        "Salary": "takeHome,gross*12,takeHome*12].every(Number.isFinite)",
        "Profit": "discountAmount,finalPrice,difference,margin,markup].every(Number.isFinite)",
        "Percentage": "Number.isFinite(percentage)",
        "Attendance": "Number.isSafeInteger(held)",
    }
    for calculator, guard in required_guards.items():
        if guard not in calculator_source:
            errors.append(f"emi-tool.js: missing numeric safety guard for {calculator}")

compressor = ROOT / "image-compressor.html"
if compressor.exists():
    compressor_source = compressor.read_text(encoding="utf-8")
    required_compressor_guards = {
        "first compression pass for small images": "while(true){",
        "96px minimum-size pass": "minScale=Math.min(1,96/longestSide)",
        "final pass at minimum dimensions": "if(scale<=minScale)break;",
        "output MIME validation": "minimum.type!==type",
        "stale image-load protection": "token!==sourceLoadToken",
        "reset invalidates pending image loads": "sourceLoadToken++;",
    }
    for description, guard in required_compressor_guards.items():
        if guard not in compressor_source:
            errors.append(f"image-compressor.html: missing {description} guard")

robots = ROOT / "robots.txt"
if not robots.exists():
    errors.append("robots.txt is missing")
elif MODE == "preview":
    if not re.search(r"(?im)^Disallow:\s*/\s*$", robots.read_text(encoding="utf-8")):
        errors.append("robots.txt must keep Disallow: / for the preview")
else:
    robots_text = robots.read_text(encoding="utf-8")
    if not re.search(r"(?im)^Allow:\s*/\s*$", robots_text) or "https://themaxtool.com/sitemap.xml" not in robots_text:
        errors.append("live robots.txt must Allow: / and reference sitemap.xml")

sitemap = ROOT / "sitemap.xml"
if sitemap.exists():
    try:
        ET.parse(sitemap)
    except ET.ParseError as exc:
        errors.append(f"sitemap.xml is invalid XML: {exc}")

print(f"Mode: {MODE}")
print(f"HTML files checked: {len(html_files)}")
print("Checks: local assets, duplicate IDs, mobile viewport, mode-specific robots, SEO description/canonical and social images, JSON-LD syntax, JS syntax, calculator and image-compressor guards, robots and sitemap.")
if errors:
    print("\n".join("FAIL: " + e for e in errors))
    sys.exit(1)
for warning in warnings:
    print("WARN: " + warning)
print(f"Warnings: {len(warnings)}")
print("PASS: all required static quality checks.")
