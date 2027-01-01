# PK-TANK — Asset Inventory & Source References

This inventory documents every publicly accessible asset collected from authorized reference sources and organized locally in the project workspace.

- **Collection Date:** 2026-12-30
- **Authorized Reference Sources:**
  - `https://pk-tank.com` (Publicly accessible — 13 routes, 14 binary assets collected)
  - `https://prasun.pk-tank.com` (Requires OpenAI/ChatGPT SSO authentication without public access — no assets collected; documented in `MISSING_ASSETS.md`)

---

## 1. Brand Assets (`public/assets/pk-tank/brand/`)

| Asset | Local Path | Original Source URL | Type | Status |
| :--- | :--- | :--- | :--- | :--- |
| Open Graph Social Image | `public/assets/pk-tank/brand/og.png` | `https://pk-tank.com/og.png` | PNG (1200×630) | Verified & Collected |
| Site Icon / Favicon | `public/assets/pk-tank/brand/icon.png` | `https://pk-tank.com/icon?a8ee6e397f746998` | PNG | Verified & Collected |

---

## 2. Project Screenshots (`public/assets/pk-tank/projects/`)

### A. AI Technical Support Platform (`Prototype`)
| Screen | Local Path | Original Source URL | Status |
| :--- | :--- | :--- | :--- |
| AI-Assisted Support Interface | `public/assets/pk-tank/projects/ai-technical-support-platform/ai-support-home.png` | `https://pk-tank.com/work/ai-technical-support-platform/ai-support-home.png` | Verified & Collected |
| Structured Network Troubleshooting | `public/assets/pk-tank/projects/ai-technical-support-platform/ai-support-slow-internet.png` | `https://pk-tank.com/work/ai-technical-support-platform/ai-support-slow-internet.png` | Verified & Collected |
| Product-Specific Diagnostic Guidance | `public/assets/pk-tank/projects/ai-technical-support-platform/ai-support-printer.png` | `https://pk-tank.com/work/ai-technical-support-platform/ai-support-printer.png` | Verified & Collected |

### B. CSP Requisition & Stock Workflow (`Prototype`)
| Screen | Local Path | Original Source URL | Status |
| :--- | :--- | :--- | :--- |
| Management Analytics | `public/assets/pk-tank/projects/csp-requisition-stock-workflow/requisition-analytics.png` | `https://pk-tank.com/work/csp-requisition-stock-workflow/requisition-analytics.png` | Verified & Collected |
| RMA & TROUT Workflow | `public/assets/pk-tank/projects/csp-requisition-stock-workflow/requisition-rma-trout.png` | `https://pk-tank.com/work/csp-requisition-stock-workflow/requisition-rma-trout.png` | Verified & Collected |
| End-to-End Requisition Visibility | `public/assets/pk-tank/projects/csp-requisition-stock-workflow/requisition-list.png` | `https://pk-tank.com/work/csp-requisition-stock-workflow/requisition-list.png` | Verified & Collected |

### C. Tailoring Business Management System (`Demonstration`)
| Screen | Local Path | Original Source URL | Status |
| :--- | :--- | :--- | :--- |
| Business Operations Dashboard | `public/assets/pk-tank/projects/tailoring-business-management-system/tailor-dashboard.png` | `https://pk-tank.com/work/tailoring-business-management-system/tailor-dashboard.png` | Verified & Collected |
| Structured New Order Workflow | `public/assets/pk-tank/projects/tailoring-business-management-system/tailor-new-order.png` | `https://pk-tank.com/work/tailoring-business-management-system/tailor-new-order.png` | Verified & Collected |
| Production & Delivery Tracking | `public/assets/pk-tank/projects/tailoring-business-management-system/tailor-production.png` | `https://pk-tank.com/work/tailoring-business-management-system/tailor-production.png` | Verified & Collected |

### D. HR Management Platform (`Demonstration`)
| Screen | Local Path | Original Source URL | Status |
| :--- | :--- | :--- | :--- |
| Central HR Operations Dashboard | `public/assets/pk-tank/projects/hr-management-platform/hrm-dashboard.png` | `https://pk-tank.com/work/hr-management-platform/hrm-dashboard.png` | Verified & Collected |
| Employee Directory & Access | `public/assets/pk-tank/projects/hr-management-platform/hrm-employees.png` | `https://pk-tank.com/work/hr-management-platform/hrm-employees.png` | Verified & Collected |
| Attendance Command Center | `public/assets/pk-tank/projects/hr-management-platform/hrm-attendance.png` | `https://pk-tank.com/work/hr-management-platform/hrm-attendance.png` | Verified & Collected |

---

## 3. Professional CV (added in this release)

- `public/documents/prasun-samadder-cv.pdf`: supplied professional CV from the owners existing materials. Used to populate career history, education, listed credentials and LinkedIn. Not independently verified with issuers. Review phone/email and all public document contents before publishing.

## 4. Drop-In Folders Prepared for Future Assets

The platform is architected so additional verified assets can be dropped in without redesigning any page:

- `public/documents/` — The CV download is active. Replace it with a newer approved public CV when needed.
- `public/assets/projects/<slug>/` — Drop additional project screenshots or MP4 demo videos here and add a structured project record in `src/content/projects.ts`.
- `public/assets/certificates/` — Drop verified certificate images/badges here and add entries to `src/content/profile.ts`.
- `public/assets/profile/` — Drop verified portrait photo here and set `photoPath` in `src/content/profile.ts`.

## Owner-supplied interface evidence (2027-01-01 portfolio update)

- TMT-ERP: operations-home.webp, sign-in.webp, verification.webp (owner-reported operational).
- STLOGYBD: corporate-home.webp (hosting not independently confirmed).
- Think Tank: editorial-home.webp (restricted-access published Site).
- Moner Kotha: bangla-home.webp (publicly published Site).
- Files are stored under public/assets/pk-tank/projects/<slug>/ and sourced from supplied screenshots. Screens including individual records, salaries, account identifiers and duplicate captures were not packaged. The bandwidth allocation process diagram and example values are clearly illustrative, not a real screenshot or actual system data.
