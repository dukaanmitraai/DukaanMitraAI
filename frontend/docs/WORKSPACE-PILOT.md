# Signed-in workspace pilot

Run the customer profile migration before backend-starter/workspace.sql on a fresh Supabase project. The production project already has both. This build uses the existing Supabase publishable key and login flags. Never add service credentials to the frontend.

Each verified user gets one private workspace on first load after profile setup. Local demo records and IndexedDB photos are never imported. A workspace stores its ledger, contacts, inventory, history sources, settings and attachment references as one document so one sale and its stock and balance changes share a revision. Reports are derived from those records. This is a limited test pilot. Never trust client totals or plan fields for settlement, subscriptions or access decisions.

- Limit per current document is 3 MiB of JSONB text including any logo. Each save writes the whole document. Evaluate normalized tables, server-side accounting validation and per-owner quotas before launch.
- Uploaded JPG, PNG and WebP originals are separate private objects up to 20 MiB each. Removal hides the reference. Prior versions can still use the object. JSON exports exclude image bytes. Plan orphan cleanup and permanent erasure with support.
- Five previous revisions in the same database allow account-level undo. Restore makes a new revision. Independent scheduled backups of database and objects, a restore drill and retention policy are pending.
- Writes are serialized in memory. Wait for the saved status before closing. On conflict export unsaved JSON, reload and re-enter the missing change. No offline durable queue or automatic merge. Other devices check on focus or once a minute while visible and prompt to reload.
- Check two signed-in devices with fictional data. Create a customer and stock, record a sale on credit, confirm stock and ledger by date on the other device after reload. Check photo download, account restore, conflict and sign-out. A different account must see none of these records.
- Run npm run build and node scripts/test-workspace-cloud.mjs with Node 24. Test isolated users in transactions that roll back. Reverting the client to the previous profile-only build leaves synced data in place but inaccessible through that UI.
