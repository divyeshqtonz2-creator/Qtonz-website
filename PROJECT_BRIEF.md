# Project Brief — Qtonz: The Living Ecosystem

**Client:** Qtonz Infosoft Pvt. Ltd. · **Tagline:** Trust is Everything. · **Concept:** The Living Ecosystem

## Goal
Move Qtonz's digital identity from a service-led software company to a **product-led technology company**, through a futuristic, interactive, premium website and a custom CMS (the *Qtonz Control Center*) that lets the team run the site without editing code.

## Priority content areas
1. **Qtonz-owned products** (the primary identity, never client projects)
2. **Verified official business partners** (never ordinary tools or platforms)
3. **Infrastructure** (approved, public-safe information only)
4. **Culture** (real Qtonz events: festivals, sports, office life…)
5. **Leadership** (board members and senior authorities only)
6. **Insights / Blog** (a full editorial platform)

Plus: company journey, global presence, about, contact, legal.

## Non-negotiable content rules
- Never invent products, partners, people, addresses, dates, achievements, awards or statistics.
- Missing information becomes **unpublished drafts** or **empty states**, never fictional public content.
- Placeholder media is flagged (`MediaAsset.isPlaceholder`) and must never stand in for real Qtonz people, offices or events.
- Partners need `relationshipVerified` and `logoUsageApproved` before they can be published.
- Office addresses are shown only when `addressApproved` is true.
- Never publish infrastructure internals (IPs, specs, network or security details).

## Known inputs
- `Product urls.txt`: Google Play listings supplied by Qtonz (7 games and 55 Android apps). These will be imported as **draft** products pending ownership and content verification. Names and descriptions will come only from the listings themselves.
- **Official logo:** supplied as `Qtonz Logo.svg` (white artwork) and integrated in `public/brand/`.
- Office locations (India and Vietnam) are pending verification.

## Working method
The site is built one stage at a time, each assigned by the client. Every stage ends with tests, a report and an updated `PROGRESS.md`. No production deploys or destructive operations without explicit approval.
