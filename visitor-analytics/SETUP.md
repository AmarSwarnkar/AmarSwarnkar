# Portfolio visitor analytics — deployment guide

This setup records BOTH the visitor's public IP address and approximate IP-derived location, but only after the visitor explicitly selects “Agree & continue”. It also records page, timestamp, browser-local visitor ID, referrer, browser/user-agent, platform, language, timezone and screen/viewport dimensions. It does not identify a visitor by legal name, email or phone number.

## Architecture
Portfolio consent banner → Cloudflare Worker (reads request IP and approximate city/region/country metadata) → Google Apps Script web app → private Google Sheet.

A raw IP address is personal data. Restrict Sheet access, set a retention period, do not publish the data, and delete records when no longer needed. This is a technical starter, not a complete legal compliance assessment.

## 1. Create the Google Sheet
Create a private Google Sheet named Portfolio Visitor Analytics. Copy the spreadsheet ID from its URL (between /d/ and /edit).

## 2. Deploy Google Apps Script
1. Open Extensions → Apps Script in the Sheet.
2. Paste the contents of google-apps-script.gs.
3. In Project Settings → Script Properties, add SPREADSHEET_ID (your Sheet ID) and SHEETS_SHARED_SECRET (a long random secret of at least 32 characters).
4. Deploy → New deployment → Web app. Execute as Me. Set access to Anyone so the Worker can call it; the shared secret protects writes.
5. Copy the deployed Web App URL. Never put the secret in frontend code or commit it to GitHub.

## 3. Deploy the Cloudflare Worker
1. Create a Worker in Cloudflare.
2. Paste cloudflare-worker.js and deploy.
3. Add Worker environment variables APPS_SCRIPT_URL (the Apps Script Web App URL) and SHEETS_SHARED_SECRET (the exact same secret).
4. Copy the Worker URL. The Worker currently allows only https://amarswarnkar.github.io. If using another custom domain, update ALLOWED_ORIGIN to that exact origin and redeploy.

## 4. Connect the portfolio
1. In src/VisitorAnalytics.jsx, set ANALYTICS_ENDPOINT to the deployed Worker URL.
2. Commit and push the change; GitHub Pages should rebuild.
3. Test in a browser that has not already saved a preference. Agree once, then verify a row appears in the private Sheet. Test Decline separately; it should send no analytics request.

## Limitations and safeguards
- IP geolocation is approximate and may show an ISP/VPN exit location, not the visitor's physical location.
- IPs can be dynamic or shared by households, offices, mobile carriers and VPNs; they do not reliably identify a person.
- Browser/device details are browser-reported and can be reduced or spoofed.
- Visitor ID is stored in that browser's local storage; clearing it or changing browsers creates a new ID.
- This records one page-view row per page load. It does not collect exact identity, GPS location, cross-device identity or guaranteed session duration.
- Publish a clear privacy notice, restrict Sheet access and configure a limited retention window before enabling collection.
