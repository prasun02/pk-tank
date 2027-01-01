# Update the existing GitHub repository (Windows)

This ZIP contains a clean source tree, not a database backup or compiled site. Keep your existing GitHub repository, Git history, Vercel project and domain.

## 1. Extract and clone

Extract the ZIP to `C:\Projects\PK-TANK_GitHub_Ready` so package.json is directly inside that directory. Open PowerShell. Replace YOUR-ACCOUNT/YOUR-REPO with the clone URL of your existing repository from GitHub > Code > HTTPS.

```powershell
cd C:\Projects
git clone https://github.com/YOUR-ACCOUNT/YOUR-REPO.git PK-TANK-repo
cd PK-TANK-repo
git switch -c pk-tank-upgrade
```

If you already have a local clone, ensure the working tree is clean, update its default branch with git pull, and create the upgrade branch there instead. Do not overwrite uncommitted work.

## 2. Copy the clean source

```powershell
robocopy "C:\Projects\PK-TANK_GitHub_Ready" "." /E /XD .git node_modules .next data /XF .env .env.local *.sqlite *.sqlite-wal *.sqlite-shm *.tsbuildinfo
git status
git diff --stat
git ls-files | Select-String '(^|/)\.env($|\.)|\.sqlite($|-)'
```

Robocopy success can return exit codes 0 through 7. This is an overlay, not a destructive mirror. It preserves repository-specific settings such as .github workflows; compare and explicitly remove obsolete tracked source files if needed. Never blindly delete old content or use /MIR. If the search reports .env.example only, that is expected. Remove any previously tracked real secrets/database files from version control before pushing, and rotate genuine exposed keys; Git history may retain previous versions.

Before publishing, review public/documents/prasun-samadder-cv.pdf and the intended public contact information.

## 3. Test locally

Node.js 22.13+ (22.x or 24.x), then:

```powershell
npm ci
npm run typecheck
npm run lint
npm test
npm run check:package
npm run build
```

Optionally configure .env.local from .env.example and start with npm run dev. Never commit the private env.

## 4. Commit and push the separate branch

```powershell
git add -A
git diff --cached --stat
git diff --cached --name-only
git commit -m "Complete PK-TANK client and career website"
git push -u origin pk-tank-upgrade
```

Inspect the staged names first. Ensure they exclude credentials, local databases, node_modules and .next. Open GitHub, create a pull request from pk-tank-upgrade to the existing default branch, then review the Vercel preview before merging. Do not force-push or create a replacement repository.

## 5. Vercel production setup

In the existing Vercel project, set Node.js to 22.x or 24.x, keep the GitHub repository and domain connected, and configure:
- NEXT_PUBLIC_SITE_URL=https://pk-tank.com
- DATABASE_PROVIDER=supabase
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY (server-side only)
- ADMIN_EMAIL
- ADMIN_PASSWORD_HASH
- ADMIN_SESSION_SECRET
- Optional email provider settings from .env.example.

Back up an existing Supabase database before changing its schema. For a new database, run supabase/schema.sql in the SQL Editor. For an existing database, compare columns/constraints and apply compatible migrations; do not overwrite leads.

Use a separate preview database when possible. Check home, /services, /projects, /experience, /contact, /admin, /sitemap.xml and /robots.txt. Submit one clearly labelled test inquiry in preview, confirm the reference and admin dashboard row, and check email delivery if configured. Test the CV and legacy /work links. Then merge the pull request and verify production. No OpenAI account or OpenAI API key is required.
