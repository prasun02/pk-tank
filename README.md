# PK-TANK — Business Technology & Professional Portfolio

Next.js App Router, TypeScript and Tailwind CSS. A founder-led technology services website for acquiring business clients and presenting Prasun Samadder's professional experience to recruiters.

## What is included
- Client-oriented homepage with solution finder, graphical service workflows, before/after illustrations, illustrative efficiency calculator, service packages and project evidence.
- Thirteen project entries, with the owner-reported operational TMT-ERP and three additional website cases (STLOGYBD, Think Tank, Moner Kotha). Authentic interface evidence, searchable categories and clear status/provenance notes.
- Public professional profile at `/experience`: career history, education, CV-listed credentials, six career tracks, LinkedIn and download-ready CV; no OpenAI/ChatGPT sign-in.
- Inquiry, consultation and referral forms; protected lead dashboard with status, private notes, follow-up dates and CSV export.
- SQLite for local development and persistent Supabase for Vercel production; optional email notifications.
- SEO metadata, social sharing previews, sitemap, robots, structured data and redirects from legacy pages.
- Marketing starter kit in `marketing/`.

## Run locally (Windows PowerShell)

Install Node.js 22.13+ (22.x or 24.x recommended).

```powershell
npm ci
Copy-Item .env.example .env.local
npm run admin:hash -- "YOUR_NEW_LOCAL_PASSWORD"
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
npm run dev
```

Paste the generated admin hash and session secret into .env.local. Visit http://localhost:3000 and http://localhost:3000/admin. See [DATABASE_SETUP.md](DATABASE_SETUP.md) for configuration. The sample password above is a placeholder; choose a new strong password. Do not commit real credentials.

## Verify

```powershell
npm run typecheck
npm run lint
npm test
npm run check:package
npm run build
npm audit --omit=dev
```

The optional `npm run verify:e2e` is for a local server using a disposable SQLite database only. Set VERIFY_BASE_URL, VERIFY_ADMIN_EMAIL, VERIFY_ADMIN_PASSWORD and VERIFY_SQLITE_PATH to the same explicit test configuration; never use production credentials or data.

## Deployment and publication
- For an existing clone containing the earlier upgrade, see [PORTFOLIO_UPDATE.md](PORTFOLIO_UPDATE.md).
- Follow [GITHUB_UPLOAD.md](GITHUB_UPLOAD.md) to update your existing GitHub repository via a new branch and preview.
- Review the public CV (including contact details), package pricing and service claims before publishing.
- For Vercel, configure Supabase and admin environment variables using [DATABASE_SETUP.md](DATABASE_SETUP.md). SQLite is intentionally blocked on Vercel to prevent lead loss.
- Review [MISSING_ASSETS.md](MISSING_ASSETS.md) before adding additional portfolio items. Use authentic materials; no protected account access is necessary.
- See [RELEASE_NOTES.md](RELEASE_NOTES.md) for checks performed and remaining production verification.
