# HVE Support, Legal, and Analytics Enhancement

## Configuration required from Hans

The Umami Cloud public environment values are configured in `.env.example` and in the
GitHub Actions Pages build:

- `NEXT_PUBLIC_UMAMI_SCRIPT_URL=https://cloud.umami.is/script.js`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID=51fb5bcd-0385-456e-8233-01a5d476eb9e`

Replace both values in the workflow and `.env.example` when migrating to self-hosted Umami.

Before enabling analytics, confirm:

- the Umami Cloud account and data region
- the desired retention period
- whether the public website ID and script URL should be maintained as GitHub Actions variables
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

- Umami Cloud region and retention settings remain unconfirmed.
- Privacy and terms pages are drafts and require legal and operational confirmation.
- `npm ci` reported 4 dependency vulnerabilities, including 1 critical and 2 high.
  They are in the existing dependency set and were not upgraded as part of this feature.
- The repository does not include browser automation tests. Mobile behavior was
  checked with a 390px headless Chromium screenshot and desktop behavior at 1440px.
