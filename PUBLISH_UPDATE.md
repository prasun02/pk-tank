# PK-TANK — publication update (2027-01-01)

## What's new

- Compact PK-TANK landing project carousel with previous/next navigation.
- Blue, mint and lavender backgrounds with a light architectural texture.
- Animated workflow packets, illustrative dashboards and ISP capacity flow; reduced-motion preference honored.
- TMT-ERP contribution copy describes business requirements, workflow design, implementation and validation.
- Portfolio contact page now uses the same private inquiry API as PK-TANK, with consent, confirmation reference and direct email fallback.
- CORS is limited to https://prasun.pk-tank.com on the public inquiry endpoint. Admin APIs remain same-origin and session-protected.
- Tested build, 11 unit tests, local client/referral/recruiter/consultation database intake, cross-origin preflight, unauthorized access, admin login and logout, lead editing and CSV export. No real production leads sent.

## Update your existing GitHub repository

Do not create another repository. Extract this ZIP to a different directory such as
`E:\PROJECTS\PK-TANK_Publish_Ready` (source files are at ZIP root).
Use the actual active clone `E:\PROJECTS\PK-TANK-repo`, NOT the extracted ZIP directory.
Review any existing modifications before switching or copying. Preserve the repository's .git, .env.local, deployment settings, and backups.

Run each block separately in Windows PowerShell:

```powershell
cd "E:\PROJECTS\PK-TANK-repo"
git status
git remote -v
git branch --show-current
```

If the working tree is clean, use the same upgrade branch from the previous update (if it exists):

```powershell
git switch pk-tank-upgrade
git pull --ff-only origin pk-tank-upgrade
```

If the branch or pull does not exist, stop and check GitHub's branches before continuing; do not force push. Copy without deleting unknown existing files:

```powershell
robocopy "E:\PROJECTS\PK-TANK_Publish_Ready" "E:\PROJECTS\PK-TANK-repo" /E /XD .git node_modules .next data /XF .env .env.local *.sqlite *.sqlite-wal *.sqlite-shm
git status --short
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

Review any robocopy errors (exit 0–7 is normally nonfatal; 8+ indicates failure).
Then review staged filenames before committing. Never stage credential files, runtime data or private client evidence.

```powershell
git add -A
git diff --cached --stat
git diff --cached --name-only
```

Only if the files are correct:

```powershell
git commit -m "Refine landing UX and connect portfolio inquiries"
git push -u origin pk-tank-upgrade
```

Create/update a pull request at GitHub from pk-tank-upgrade to the branch that Vercel actually uses for production. Review the Vercel preview, then merge; do not assume main or business-1 without checking. If a conflict occurs, resolve it before merging.

## Production lead configuration

The personal portfolio is already deployed separately; its form needs the new PK-TANK API running on https://pk-tank.com to store leads. Configure the existing Vercel production project environment before deployment. Use the existing Supabase project if already configured; run the supplied schema only if required and review it first (no destructive reset).

- NEXT_PUBLIC_SITE_URL=https://pk-tank.com
- DATABASE_PROVIDER=supabase
- SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY: server-side only, from your own Supabase project.
- ADMIN_EMAIL, ADMIN_PASSWORD_HASH, ADMIN_SESSION_SECRET (do not expose any real credentials).
- Optional email notifications: EMAIL_PROVIDER=resend (RESEND_API_KEY, verified INQUIRY_FROM_EMAIL, INQUIRY_NOTIFY_TO), or smtp with the SMTP_* variables. If none, messages remain stored in admin and no mail arrives. Never use an OpenAI password or API key for this.

Use existing DATABASE_SETUP.md for detailed instructions. Do not use SQLite on Vercel (the application explicitly requires durable Supabase there).
After saving environment variables, redeploy the correct production branch. Then submit a clearly labeled test from each live client/recruiter/consultation/referral and personal portfolio form; confirm references and records in /admin. Verify receipt in your own mail inbox only if email provider configured. Do not claim live email has been tested until that occurs.
