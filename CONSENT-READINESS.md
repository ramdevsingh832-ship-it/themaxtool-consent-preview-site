# Consent Readiness — TheMaxTool Separate Preview

## Scope and safety
- This repository is a separate, non-production Preview copy.
- Do not change the original Preview repository or the live website as part of this work.
- Keep this site non-indexable: preserve `noindex,nofollow` and the crawler-blocking `robots.txt`.
- Do not publish or configure production AdSense settings from this repository.

## Current Preview state
- The current Preview code does not load Google Analytics or Google AdSense scripts.
- The Privacy Policy and Cookie Policy describe the current Preview behavior and browser storage/third-party resource use.

## Before any future advertising launch
- If personalized ads are served to users in the EEA, UK, or Switzerland, use a Google-certified CMP integrated with the IAB TCF as required by Google's publisher policies.
- Configure and publish consent messaging in the appropriate AdSense account UI; a custom banner alone is not a certified CMP and must not generate a fabricated TCF string.
- Review applicable local privacy and cookie requirements for all target regions.

## QA checklist
- [ ] Privacy Policy opens and both English/Hindi language views work.
- [ ] Cookie Policy opens and both English/Hindi language views work.
- [ ] Mobile layout has no horizontal overflow or clipped text.
- [ ] Links navigate to the intended pages.
- [ ] `index.html` retains `noindex,nofollow`.
- [ ] `robots.txt` continues to disallow crawling.
- [ ] Browser Network tab confirms no Analytics or AdSense requests in this Preview.
- [ ] Confirm the Pages deployment uses this repository, not the original Preview or live site.
