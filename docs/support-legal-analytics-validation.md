# HVE Support, Legal, and Analytics Enhancement

## Configuration required from Hans

Umami analytics is disabled until both public environment values are supplied:

- `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`

Use the Umami Cloud script URL and website ID, or replace both values with the corresponding
self-hosted Umami values. See `.env.example`.

Before enabling analytics, confirm:

- the Umami Cloud account and data region
- the desired retention period
- whether website ID and script URL should be stored as GitHub Actions variables or repository secrets
- the effective date and final jurisdiction for the privacy and terms drafts
- email retention and deletion practices
- legal review of the Privacy Policy and Terms of Use

## Implemented

- `/support`
- `/privacy`
- `/terms`
- `/accessibility`
- Footer links for Support, Privacy Policy, Terms of Use, and Accessibility
- Privacy-first Umami script loading that remains disabled until configured
- Non-PII event names for:
  - `assessment_click`
  - `workshop_inquiry_click`
  - `support_contact_click`
- Automatic Umami page-view and referral tracking when analytics is configured

The support page names HVE Global LTD, lists `support@hveglobal.ca` and
`info@hveglobal.ca`, covers corporate inquiries and HVE products and services,
and does not include telephone numbers or Superion or Marketplace commitments.

## Validation

- `npm ci`: completed successfully
- `npm run build`: completed successfully
- Static routes generated:
  - `/support`
  - `/privacy`
  - `/terms`
  - `/accessibility`
- Headless Chromium rendered all four new routes successfully
- Headless screenshots verified the support page at 1440px and 390px widths
- Footer and support contact links inspected in generated HTML

## Known issues

- Umami values are not supplied, so analytics does not run in the current build.
- Privacy and terms pages are drafts and require legal and operational confirmation.
- `npm ci` reported 4 dependency vulnerabilities, including 1 critical and 2 high.
  They are in the existing dependency set and were not upgraded as part of this feature.
- The repository does not include browser automation tests. Mobile behavior was
  checked with a 390px headless Chromium screenshot and desktop behavior at 1440px.
