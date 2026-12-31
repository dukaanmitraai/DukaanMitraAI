# DukaanMitra AI — Frontend

**Har Dukaandaar Ka AI-Powered Digital Munim**

React + TypeScript + Tailwind CSS + Vite progressive web application for small/family businesses. This directory is an independent frontend and has no backend dependency. A future backend can run in a different repo or folder.

## Run locally

Use Node 22.12+ (24 recommended) and npm.

```sh
npm ci
npm run dev
# Production PWA:
npm run build
npm run preview
```

Open the URL printed by Vite. The dashboard is the default route. Public marketing website: `/#/home`.

## Features

- Responsive dashboard with data-driven KPIs and charts.
- Offline English, Hindi, Marathi and Hinglish interface dictionaries; onboarding defaults to Hinglish for new workspaces, and language selection persists. User-entered business records and original file contents are unchanged.
- Animated homepage dashboard, chart bars and ambient graphics; honors reduced-motion preference.
- Enquiry create/edit/delete, status and reason filters; follow-up queue and consent-aware manual WhatsApp links.
- Customer directory with purchase/retention information.
- DemandRadar missed-sales analytics; QuotePilot estimate creation and print/save to PDF.
- StockRescue stock flags, simple CSV import and export, and BusinessDNA searchable knowledge notes.
- Reports, transparent Business Score, demo pricing, profile and data settings.
- Public marketing website, demo onboarding, legal notice, help and admin preview.
- Installable PWA manifest and application icons, online/offline indicator, build-versioned service worker. After one successful online visit, the built app shell can load offline. Data edits are stored in localStorage, not synced.

## Deploy on Vercel

Import the GitHub repository, select **frontend** as Root Directory, Vite as Framework, `npm ci` as install command, `npm run build` as build command, `dist` as output directory, Node 24.x or 22.x. No environment variables are required in demo mode. `vercel.json` configures build settings and service-worker cache headers. Hash routing does not require a catch-all rewrite.

## Backend integration

`src/api.ts` exposes a future fetch transport. `src/types.ts` defines frontend data models. `src/store.tsx` is the local demo adapter. Replace that adapter with authenticated API calls after the backend delivers the agreed contract. Copy `.env.example` to `.env.local` and configure `VITE_API_BASE_URL` when connecting; merely setting the URL does not enable live mode.

See [docs/BACKEND_CONTRACT.md](docs/BACKEND_CONTRACT.md).

## Important limitations

- Demo only: **no actual authentication, server authorization, tenant isolation, subscriptions, payments, AI, automated WhatsApp, or cloud sync.** All plans are preview labels, not enforced entitlements. No real credentials are requested.
- Browser storage is not a secure database; use fictional sample data. Data can be lost after storage clear. Export before resetting.
- English, Hindi and Marathi interface dictionaries are available; untranslated explanatory or legacy text falls back to English.
- Stock import handles simple comma-separated rows, not arbitrary Excel or quoted CSV.
- Quote and bill print use browser print/PDF; quotations are estimates and demo bills are not validated GST invoices.
- PWA installation requirements differ by browser and require HTTPS (or localhost) and a production build.
- Data charts calculate from entered information, not verified accounting records.

Source assets: the user’s two updated DukaanMitra AI logos (`public/assets/logo-horizontal.webp` and `public/assets/logo-square.webp`), trimmed to remove external whitespace. The PWA, favicon, maskable and Apple touch icons use the original shopping-bag chatbot mark.

### Animated launch intro

The first document paint includes the uploaded standalone shopping-bag mark and wordmark. The branded splash floats and reveals for about 2.7 seconds (or until the React workspace mounts, if loading takes longer). Skip intro bypasses the minimum timing; reduced-motion preferences bypass motion and the minimum duration. It is not repeated on in-app route navigation. Both optimized assets are included in the versioned offline app shell.

## v2 — daily operations + retention

- Sales/billing and purchases: product lines, discounts, one selected GST rate per transaction, paid/credit amounts, transaction snapshots, stock updates, weighted-average purchase cost, customer history and linked enquiry conversion. Print/PDF demo bill, CSV, consent-aware manual WhatsApp.
- Udhari / supplier payable ledger: opening balances, automatically linked unpaid invoices, partial settlements and payment history. Recovery does not double-count sales.
- Supplier directory, next-order reminders and latest recorded price comparison. Expiry dates and low/aged stock rules.
- Basic GST summary and export (no e-invoicing, GST portal, eligibility determination, or filing).
- Business Action Centre and notification count based on recorded stock, expiry, due balances, follow-ups, quotes and inactivity.
- Monthly Impact Report uses owner-entered, evidence-referenced benefits; missed-sale opportunity value is separate. No automatic ROI claim.
- Customer retention tracking from last purchase, recorded sales, and manual contact dates. Admin preview contains only local device visit counts, not real platform retention or renewal metrics.
- Statistical 28-day sales forecast (minimum 7 distinct recorded sale days), not generative AI.
- Business card with contact QR/vCard, native share, PNG and print/PDF. Local printed-English image OCR beta (Tesseract.js); engine assets downloaded only when first used. Review extracted text and enter transactions manually.
- Local referral records and preview Founder Club. No real referral rewards, seat counts, or payment.
- Offline English / Hindi / Marathi interface dictionaries, light/dark/system preference. Some explanatory, browser/system, and legacy copy falls back to English. Business names, notes, and user data are not automatically translated.
- Pricing: 7-day sample-data demo, Starter ₹199/month or ₹1,999/year, first 50 Founder Growth ₹399/month or ₹3,499/year with 12-month price protection, Growth ₹549/month or ₹5,499/year. Monthly and yearly only; demo labels only, no collection or gating.
- Existing browser data migrated without inventing new transaction history. To see the v2 sample transactions, export your local data first, then restore sample data in Settings (replaces local records).
- OCR code, core and English language data come from pinned npm dependencies; build copies assets into dist/ocr. No OCR requests to a third-party AI service; the first scan requires resources to download. OCR asset caching is lazy, separate from the versioned app shell.

### Tests
```sh
npm run typecheck
node scripts/test-intro.mjs
node --experimental-strip-types scripts/test-business.mjs
node --experimental-strip-types scripts/test-pricing.mjs
npm run build
```

All data remains a fictional-data frontend demonstration; there is no real auth, tenant separation, cloud sync, payment processing, operational membership or verified business reporting. Do not use real confidential records until backend, financial validation, privacy, security, backup and production monitoring are implemented. Vercel deployment remains a noncommercial demo; verify a commercial-use hosting choice before selling access.

## v3 — corrected mobile and desktop workflows
- Search fields, names, FAQs, charts and tooltip contrasts in dark mode. Responsive record cards on narrow screens, original desktop tables. Restrained motion with reduced-motion support.
- All previous CSV export buttons now open one file generator: genuine CSV, XLSX, DOCX and paginated PDF (browser-rendered text image pages for multilingual display). Native file sharing when supported; otherwise download the file and attach it manually. No background transmission.
- Removed inaccurate OCR and its runtime packages. Bill Files stores camera/uploaded original images directly in IndexedDB on this device. Rotate/preview/download, manually enter data below the photo, and save with a business-code bill number. Inventory-linked products update stock; unlinked manual lines do not. New parties created with entered name/address/phone; payment balances link to ledger. Optional handwritten signature areas on print, no electronic signature. No tax invoice certification.
- First device visit: six illustrated product walkthrough slides (actual demo screen captures), skip option, existing brand animation, and profile setup. Custom JPG/PNG logos resized to device-local WebP. Existing demo records preserved on setup.
- Local account/session preview, direct support phone/email, explicit local permanent deletion with reason and typed confirmation. **Real OTP, Google or email authentication, server-side deletion, cross-device data isolation and billing are not connected.** No SMS or OAuth provider activated. Authentication controls are clearly disabled; a local session is not a security boundary.
- Monthly/annual only: Starter ₹199 / ₹1,999; Founder Growth ₹399 / ₹3,499 (first 50 proposed, 12-month price protection); Growth ₹549 / ₹5,499. Pro removed pending secure multi-branch and role support. Existing Pro demo selection migrates to Growth. Annual impact fee defaults to annual / 12.
- Bill photos are separate from the JSON records backup: download original images from Bill Files. Retain separate copies. Use fictional demo records only. Commercial production requires secure backend, hosted file and auth configuration and operational review.
- Visiting card sharing exports the complete designed PNG (business logo, details, QR), not text. Actual card PDF download and print are available. Email/WhatsApp use the native share sheet if it accepts files; otherwise download the PNG and attach manually. Browser mailto/WhatsApp links cannot auto-attach local files.

### Date-wise history (v3.1)
Open the calendar on any operational module or the Date-wise history sidebar item (`/#/history`). Select a single day or a range, use Today/This month/All dates, filter by module and search party, product or reference. History uses the recorded business dates, including individual ledger repayments, bill photo save dates and linked inventory transaction records. Original bill images can be downloaded from their history entries. Sales/purchase registers also accept an exact day. The export dialog creates CSV, PDF, XLSX or DOCX files of the selected history.
The frontend stores data only in localStorage and bill images in IndexedDB. Latest status and note values are displayed, not prior versions; a production backend must implement authenticated tenant isolation, change audit events, stock movements, reliable synchronization and backups for true durable historical records.

## v4 — Simple and Advanced workspace / owner console
Simple mode is default, with daily actions, sales, udhari, stock, customer records, date history and growth links. Advanced mode restores the entire dashboard and sidebar. Mode is persisted locally; Show all tools and global search keep other features accessible. Public admin preview removed.
Run npm run dev:owner for separate, fictional local owner console. npm run build:owner builds production dist-owner, no sample dataset. It requires a verified same-origin backend; customer dist never includes the owner UI. See docs/backend-starter/README.md and docs/CLOUDFLARE_DEPLOYMENT.md.

## Customer authentication pilot
Google OAuth and email OTP replace the proposed SMS flow. See [activation and testing guide](docs/AUTH_SETUP.md). Public provider flags default to false. The cloud account profile is separate from local fictional demo records and no paid plans, payment enforcement, owner device enrollment or accounting cloud sync are activated by this build.
