# Proposed API contract for the next backend phase

Base path: /api/v1. Use a separate backend service/repository. This is a proposal, not implemented endpoints.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/register | Create authenticated owner and new tenant |
| POST | /auth/login | Authenticate with secure session |
| POST | /auth/logout | Revoke session |
| GET | /me | User, authorized tenant, role, plan |
| GET/PATCH | /business/profile | Business details |
| GET/POST | /enquiries | List/create enquiries |
| PATCH/DELETE | /enquiries/:id | Update/delete authorized record |
| GET/POST | /customers | List/create customers |
| PATCH/DELETE | /customers/:id | Update/delete authorized customer |
| GET/POST | /quotes | List/create quotations |
| PATCH/DELETE | /quotes/:id | Edit/delete quotation |
| GET/POST | /stock | List/create stock record |
| PATCH/DELETE | /stock/:id | Edit/delete stock |
| GET/POST | /notes | List/create business knowledge |
| PATCH/DELETE | /notes/:id | Edit/delete note |
| GET | /reports?from=&to= | Verified calculated business aggregates |
| GET | /subscription | Current entitlement and expiry |
| POST | /payments/orders | Create gateway order server-side |
| POST | /payments/webhooks | Verified payment-provider webhook |
| GET | /export | Authorized portable export |
| POST | /ai/insights | Future consented and metered AI endpoint |

Models start with `src/types.ts` but backend IDs, money precision (integer paise), ownership, timestamps, validation, pagination, and audit fields must be agreed. Use authenticated sessions, enforce tenant membership/roles for every query, validate all inputs server-side, verify payment signatures and idempotency, limit request rates, implement real subscription enforcement and data deletion. Prefer secure HttpOnly cookies for browser auth with CSRF protections, or an appropriately secured token architecture; never store privileged tokens or private API keys in VITE_* variables. Allow the exact frontend origin in CORS. Return structured errors with a stable code and human-readable message. Do not enable live data until security, privacy, backup and restore testing is complete.

For offline sync, use a durable local outbox with idempotency keys, version/conflict resolution and authenticated writes. Current localStorage demo is not a synchronization mechanism.

## v2 operations (proposed extensions)

| Method | Endpoint | Purpose |
|---|---|---|
| GET/POST | /transactions | Atomic sale/purchase posting, stock and cost snapshot updates, customer history, linked credit balance; idempotent |
| GET/POST | /suppliers | Tenant-scoped supplier records and purchase reminders |
| PATCH/DELETE | /suppliers/:id | Authorized supplier changes; protect outstanding balances |
| GET/POST | /ledger | Receivables / payables and opening balances (avoid duplicate invoices) |
| POST | /ledger/:id/payments | Idempotent positive partial payment capped at outstanding amount |
| GET | /gst-records | Record-only tax summary and export; accountant validation required |
| GET | /actions | Derived daily action list |
| GET/POST | /impact | Owner-verified evidence-backed incremental benefits; deduplicate |
| PATCH/DELETE | /impact/:id | Correct entries with audit trail |
| GET | /retention | Shop customer segmentation and contact history |
| GET | /forecast | Statistical forecast with coverage and caveats |
| GET/POST | /referrals | Verified attribution and eligibility |
| GET | /founder-membership | Real remaining slots, eligibility, duration and verified subscription status |
| POST | /activity | Minimal consented activity analytics, tenant isolation and retention policy |
| GET | /admin/subscription-retention | Admin-only aggregate cohorts and actual renewal/churn metrics |

Transactions should use authoritative integer-paise arithmetic, database transactions, nonnegative stock, validated tax treatment, write-once audit entries and compensating credit/debit notes instead of silent edits. Verify actual payment receipt server-side; never trust submitted demo statuses. Platform-wide referral rewards and membership are verified on the backend; don't expose other tenants' records. Real subscription pricing and tax handling require approval before production payments. Keep secure deployment and database secrets outside frontend code. Add durable offline sync after testing conflicts and duplicate writes.

## v3 production handoff
- Auth: use server-verified mobile OTP or OAuth (Google; email optional), server-issued sessions and tenant-role authorization. SMS provider fees/limits may apply; do not emulate OTP or collect credentials in a frontend-only build. Account deletion needs explicit re-authentication, reason, confirmation, tenant authorization, and server-side cleanup/retention policy.
- Bill archive: migrate local attachments to private tenant-scoped object storage; file MIME and size validation, authorization and backup. Store source bill metadata and rotation separately. The manual bill interface replaces OCR; no third-party image API is required.
- Bill numbers must be allocated atomically by tenant/business code and fiscal period on the server. Local demo numbering is only unique within stored records. Persist item snapshots, party contact/address, optional GST and balance links, signature-line preference. No verified GST compliance claims.
- Pricing: monthly/annual only; Starter 199/1999, Founder Growth 299/2999, Growth 399/3999 INR. Pro not offered until real branch/role authorization and tested production features exist.
