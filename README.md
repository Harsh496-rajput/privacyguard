# PrivacyGuard

Assist users in identifying and masking common sensitive text patterns before sharing documents.

## Overview and existing setup

Browser-side PDF and text redaction with a CSS 3D interface and persistent light/dark theme.

## Run

`npm install`, `npm run dev`, `npm test`, `npm run build`.

Deploy on Vercel using the Vite preset. No backend, account or API key required.

## Limitations

Pattern matching detects common emails, Indian phone/PAN patterns, IP-like strings and long numeric IDs. It is not comprehensive PII detection. Review output manually. PDF export creates a new text-only document; scanned PDFs, original layout and non-Latin PDF export are not supported. Never treat the tool as a guarantee of anonymization.

## Technology stack

JavaScript, Vite, PDF.js and jsPDF.

## System architecture

```mermaid
flowchart TD
    N0["Input text or selectable-text PDF"] --> N1
    N1["PDF.js text extraction"] --> N2
    N2["Pattern matching"] --> N3
    N3["Redacted text preview"] --> N4
    N4["New text-only PDF export"]
```

## Application workflow

```mermaid
flowchart LR
    N0["Load a sample text document or PDF"] --> N1
    N1["Detect supported sensitive patterns"] --> N2
    N2["Review masked preview"] --> N3
    N3["Export redacted text or new PDF"] --> N4
    N4["Manually verify output"]
```

## How to use

1. Load a sample text document or PDF.
2. Detect supported sensitive patterns.
3. Review masked preview.
4. Export redacted text or new PDF.
5. Manually verify output.

## Project structure

```text
privacyguard/
├── README.md
├── index.html
├── package.json
├── src
├── test
└── vercel.json
```

## Suggested verification checklist

- [ ] Test synthetic email, phone and ID patterns.
- [ ] Review output for missed sensitive content.
- [ ] Confirm output is a new text-only PDF.
- [ ] Run npm test and npm run build.

This is a reproducible checklist for local verification; the documentation update does not claim that these tests were executed.

## Repository and portfolio

[Source code](https://github.com/Harsh496-rajput/privacyguard) · [Harsh Raj portfolio](https://www.harshrajportfolio.in/)
