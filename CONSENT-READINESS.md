# TheMaxTool Preview — Consent Readiness Notes

Branch: feat/preview-consent-readiness (based on main)

## Scope and safety
- Preview repository only. Do not modify the production/live deployment or AdSense account settings.
- The Preview branch must retain its `noindex,nofollow` directives and crawler-blocking `robots.txt`.
- Do not add an improvised consent banner or a home-made TCF string. A visual banner is not a Google-certified CMP.

## Current verified Preview baseline
- The `main` homepage currently has `noindex,nofollow` and does not load Google Analytics or Google AdSense scripts.
- Privacy and cookie text should describe the actual Preview deployment, not a different production branch.
- Local browser storage and third-party fonts/tool libraries are separately disclosed.

## AdSense / CMP setup boundary
Google's publisher policy requires a Google-certified CMP integrated with IAB TCF when serving personalised ads to users in the EEA, UK and Switzerland. Google's AdSense Privacy & messaging product is one supported route. Its message and account-level settings are configured in the AdSense UI, not by adding an arbitrary HTML banner in this repository.

Before production advertising is enabled:
1. Confirm the exact production domain and approved AdSense property.
2. In AdSense, review Privacy & messaging and create/publish the applicable European regulations message (and relevant US state privacy messages if applicable).
3. Confirm that the chosen CMP is listed as Google-certified and supports the required web/TCF functionality.
4. Only then deploy the appropriate AdSense code/configuration to the authorised production branch/domain.
5. Update the Privacy Policy and Cookie Policy to match the services actually active.
6. Test consent choices, re-opening/editing choices, language, mobile layout, and that no ad request is sent before the CMP has initialized where required.

## Preview QA checklist
- Open `privacy.html` and `cookies.html` on the Preview deployment.
- Check English/Hindi toggles, mobile width, footer links, and console/network requests.
- Confirm Preview has no AdSense or Analytics requests.
- Confirm Preview remains excluded from indexing.
- Do not treat a local banner or a missing script as proof of legal compliance.
