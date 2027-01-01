# Release notes — 2027-01-01

## Completed
- Preserved the outcome-first SaaS design, interactive solution finder, workflow graphics, before/after comparison, illustrative calculator and service packages from the Antigravity version.
- Completed public recruiter journey using the supplied CV, career timeline, education, listed credentials and LinkedIn; removed reliance on the protected portfolio.
- Added a website demonstration case study and connected it to relevant services and solution recommendations.
- Added page-specific metadata and canonical/share links, plus legacy-route redirects so old links can reach their replacement pages.
- Corrected inquiry field-validation handling and added direct email fallback. Vercel now requires a persistent database.
- Updated dependency versions and resolved known production advisories reported by npm audit at verification time.
- Hardened package hygiene and local verification script: no real env files, runtime SQLite database, dependency directory, compiled artifacts or default admin password are included.

## Verification performed
- TypeScript and ESLint checks.
- Ten automated tests; production build generated 47 pages.
- Eight end-to-end local API/auth checks with disposable SQLite: inquiry, referral, admin access, login, status, notes, follow-up, CSV export and logout.
- Local Chromium desktop/mobile checks: solution selection, calculator, CV HTTP response, career history, legacy redirect, eight key routes, no horizontal overflow on home/profile/contact and no browser page errors during checked paths.
- Production npm audit: zero reported known vulnerabilities at verification time (not a guarantee of security).

## Owner actions still needed
- Review the public CV and contact details. Confirm package prices, service scope and availability.
- Provide original screenshots, video files, badge verification links and additional project material as desired.
- Configure and verify real Supabase, optional SMTP/Resend and Vercel preview. The local checks did not use real production services.
- For scaling beyond a small site, use a shared persistent rate limiter; the current per-IP limiter is in memory.
- Rotate any genuine secrets that may have been included in earlier archives or tracked in Git. A gitignore change does not erase earlier Git history.
- No GitHub commit, push, production deployment, or external credential verification was performed as part of this release.
