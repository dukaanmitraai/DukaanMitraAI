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
