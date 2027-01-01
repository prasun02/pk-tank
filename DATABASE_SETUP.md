# PK-TANK — Database & Environment Setup Guide

PK-TANK supports two database backends through a unified repository adapter (`src/lib/db/`):

1. **SQLite (`DATABASE_PROVIDER=sqlite`, default)** — Zero external dependencies using Node.js 22.13+ or 24 built-in `node:sqlite`. Ideal for local development, testing, and single-server VPS hosting.
2. **Supabase PostgreSQL (`DATABASE_PROVIDER=supabase`)** — Required for Vercel deployments by the repository adapter. Use persistent PostgreSQL rather than ephemeral local SQLite.

---

## Option A: Local Development with SQLite (Default)

1. Copy `.env.example` to `.env.local`:
   ```powershell
   Copy-Item .env.example .env.local
   ```
2. Generate a secure administrator password hash:
   ```powershell
   npm run admin:hash -- "ChooseAStrongPassword123!"
   ```
3. Generate a random 32-byte session secret:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
4. Set these variables in `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   DATABASE_PROVIDER=sqlite
   SQLITE_DB_PATH=./data/pktank.sqlite
   ADMIN_EMAIL=admin@pk-tank.com
   ADMIN_PASSWORD_HASH=scrypt:...
   ADMIN_SESSION_SECRET=<64-hex-char-secret>
   ```
5. Start the app (`npm run dev`). The SQLite file and tables (`inquiries`, `referral_inquiries`) initialize automatically on first request.

---

## Option B: Production Deployment with Supabase PostgreSQL

1. Create a free Supabase project at [https://supabase.com](https://supabase.com).
2. Back up any existing database and review the schema for compatibility. On a new project, open the **SQL Editor** in Supabase and run the complete schema in `supabase/schema.sql`.
   - Creates `public.inquiries` and `public.referral_inquiries` with constraints and indexes.
   - Enables **Row-Level Security (RLS)** and revokes all direct `anon` and `authenticated` table access so only authenticated server-side routes can read or write leads.
3. Configure production environment variables (in Vercel / hosting dashboard):
   ```env
   NEXT_PUBLIC_SITE_URL=https://pk-tank.com
   DATABASE_PROVIDER=supabase
   SUPABASE_URL=https://<your-project>.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key-server-only>
   ADMIN_EMAIL=admin@pk-tank.com
   ADMIN_PASSWORD_HASH=scrypt:...
   ADMIN_SESSION_SECRET=<64-hex-char-secret>
   ```
   > **Security Warning:** Never prefix `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD_HASH`, or `ADMIN_SESSION_SECRET` with `NEXT_PUBLIC_`.

---

## Optional Email Notifications

By default (`EMAIL_PROVIDER=none`), inquiries are securely stored in the database without sending external emails. To enable email alerts:

- **Resend:** Set `EMAIL_PROVIDER=resend`, `RESEND_API_KEY=...`, `INQUIRY_NOTIFY_TO=you@domain.com`, and a verified `INQUIRY_FROM_EMAIL`.
- **SMTP:** Set `EMAIL_PROVIDER=smtp`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `INQUIRY_NOTIFY_TO`.
