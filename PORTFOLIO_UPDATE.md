# Existing PK-TANK repository: portfolio evidence update
This is the full latest clean source package, based on the earlier GitHub-ready release. It adds TMT-ERP, STLOGYBD, Think Tank, and Moner Kotha. No new database migrations or real environment values are included.

## Windows PowerShell
1. Extract this new ZIP to E:\PROJECTS\PK-TANK_Portfolio_Update (package.json must be immediately inside this folder).
2. Open the existing clone, not a new repository:

```powershell
cd "E:\PROJECTS\PK-TANK-repo"
git status --short --branch
```

If the earlier pk-tank-upgrade is still the pending upgrade branch and working tree is clean, use it. If it has already been merged, start a new update branch from the latest production branch (check Vercel production branch, do not assume it).
```powershell
git switch pk-tank-upgrade
```

Copy this version non-destructively. Review any extra existing files, do not use /MIR.
```powershell
robocopy "E:\PROJECTS\PK-TANK_Portfolio_Update" "E:\PROJECTS\PK-TANK-repo" /E /XD .git node_modules .next data /XF .env .env.local *.sqlite *.sqlite-wal *.sqlite-shm *.tsbuildinfo
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

Run one command at a time. Stop and resolve any errors. Review the source change and all public assets:
```powershell
git add -A
git --no-pager diff --cached --stat
git ls-files | Select-String '(^|/)\.env($|\.)|\.sqlite($|-)'
```

Only .env.example should be a tracked environment file. No real secrets or runtime DB files should be tracked. If already tracked, remove them from tracking and rotate any exposed secrets before pushing.
```powershell
git commit -m "Add ISP ERP and website portfolio evidence"
git push -u origin pk-tank-upgrade
git status
```

Review the Vercel preview before merging PR. Check home, /projects/tmt-erp, /projects/stlogybd, /projects/think-tank, /projects/moner-kotha, /industries/internet-service-providers and /experience. Do not reconfigure working production env/database values for this content-only update. The separate Prasun portfolio is hosted independently.
