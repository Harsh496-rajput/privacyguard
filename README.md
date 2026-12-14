# PrivacyGuard

Browser-side PDF and text redaction with a CSS 3D interface and persistent light/dark theme.

## Run

`npm install`, `npm run dev`, `npm test`, `npm run build`.

Deploy on Vercel using the Vite preset. No backend, account or API key required.

## Limitations

Pattern matching detects common emails, Indian phone/PAN patterns, IP-like strings and long numeric IDs. It is not comprehensive PII detection. Review output manually. PDF export creates a new text-only document; scanned PDFs, original layout and non-Latin PDF export are not supported. Never treat the tool as a guarantee of anonymization.
