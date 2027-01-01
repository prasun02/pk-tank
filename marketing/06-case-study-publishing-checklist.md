# 06 — Case-Study Publishing Checklist

Use this checklist before adding any new project entry to `src/content/projects.ts` so every published case study maintains PK-TANK's credibility and technical SEO quality.

---

## Authenticity & Honesty Checks
- [ ] **Accurate Status Label:** Chosen honestly from `Live`, `Prototype`, `Demonstration`, `Private Preview`, `Previously Deployed`, or `Availability Unverified`.
- [ ] **Authentic Screenshots Only:** Every image in `public/assets/projects/<slug>/` is a genuine capture of the real interface — zero AI-generated mockups presented as finished software.
- [ ] **No Confidential Client Data:** Redact or replace real customer phone numbers, passwords, private emails, or proprietary financial figures before capturing screenshots.
- [ ] **Verified Claims Only:** No invented user counts, fabricated revenue percentages, or fake testimonials. Use clear qualitative design benefits where commercial telemetry is unavailable.
- [ ] **Honest Role Attribution:** Clearly describe your actual contributions vs. team/third-party parts.

## Completeness Checks
- [ ] Clear 1-sentence summary & business problem statement
- [ ] 3–5 step `systemWorkflow` array showing how the system works operationally
- [ ] Concrete `features` and `technologies` arrays
- [ ] At least 2–3 high-resolution PNG/WebP screenshots with descriptive `title`, `caption`, and accessible `alt` text
- [ ] Optional `demoVideoUrl` tested for playback without slowing initial page load
- [ ] `challengesAndLessons` capturing real engineering insights
- [ ] Verified `liveUrl` / `repositoryUrl` (if publicly accessible) tested for HTTP 200

## Technical SEO & Conversion Checks
- [ ] Linked to its matching `serviceSlug` and `relatedSlugs`
- [ ] Verified in `ASSET_INVENTORY.md` with source reference
- [ ] Verified locally on desktop (`1440px`) and mobile (`390px`) including lightbox zoom
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly
