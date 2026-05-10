# MWIL Dashboard — Project Context for Claude Code

## What This Project Is
A web dashboard for McGill Women in Leadership (MWIL), a large interfaculty student organization at McGill University with 12 portfolios and 50+ members. The dashboard replaces a fragmented system where each portfolio used different tools.

---

## Tech Stack
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Data source:** Google Sheets published as CSV (one Sheet per portfolio)
- **Hosting:** Netlify
- **No backend / no database** — all data lives in Google Sheets

---

## Data Architecture

Each of the 12 portfolios has its own Google Sheet with 5 tabs, published as CSV:
- **Roster** — Name, Role, Email, Slack handle
- **Tasks** — Task name, Owner, Due date, Status (Not Started / In Progress / Done / Overdue)
- **Events & Projects** — Event name, Date, Stage (Planning / Confirmed / Complete), Notes
- **Budget** — Item, Allocated ($), Spent ($), Remaining ($)
- **Meeting Notes** — Date, Attendees, Decisions, Action items

CSV URLs are stored in `/src/config/portfolios.js` — update this file when adding or changing portfolios. Never hardcode URLs elsewhere.

---

## Application Structure

### Two Dashboards

**1. Public Dashboard** (`/`)
- Visible to all club members via a shared URL
- Shows: upcoming events across all portfolios, each portfolio's team and active projects
- No sensitive financial or flag data
- Clean, welcoming, easy to read at a glance

**2. President's Dashboard** (`/president`)
- Password protected (simple password check on the route — no auth library needed)
- Password stored in `/src/config/auth.js` as a plain string — keep this file out of GitHub (add to .gitignore)
- Shows everything on the public dashboard PLUS:
  - Portfolio health flags: ✅ On Track / ⚠️ Needs Attention / 🔴 Urgent
  - Budget status per portfolio (allocated vs. spent, progress bar)
  - Overdue tasks across all portfolios
  - Last updated timestamp per portfolio (when the Sheet was last edited)

---

## Key Behaviours

- **Data fetching:** Fetch all 12 portfolio CSVs on page load. Parse with PapaParse. Show a loading state while fetching.
- **Refresh:** Include a manual refresh button — no auto-polling needed.
- **Error handling:** If a Sheet fails to load, show a clear error card for that portfolio rather than crashing the whole page.
- **Responsive:** Must work on mobile (members will check this on their phones).
- **Performance:** Fetch CSVs in parallel (Promise.all), not sequentially.

---

## Design Direction
- MWIL is a professional women's leadership organization at a university
- Tone: polished, clean, confident — not corporate, not overly playful
- Colour palette: use MWIL brand colours if provided, otherwise default to deep navy + warm white + a single gold accent
- Typography: refined and readable — prioritize clarity over decoration
- The public dashboard should feel welcoming to all members
- The president's dashboard can be denser and more data-forward

---

## File Structure
```
mwil-dashboard/
├── public/
├── src/
│   ├── config/
│   │   ├── portfolios.js     ← CSV URLs + portfolio metadata
│   │   └── auth.js           ← president password (gitignored)
│   ├── components/
│   │   ├── PublicDashboard/
│   │   ├── PresidentDashboard/
│   │   └── shared/           ← reusable cards, loaders, flags
│   ├── hooks/
│   │   └── usePortfolioData.js  ← fetching + parsing logic
│   └── App.jsx
├── .gitignore                ← must include src/config/auth.js
├── CLAUDE.md
└── vite.config.js
```

---

## Rules for Claude Code
1. **Always check `portfolios.js`** before hardcoding any portfolio name, URL, or data reference.
2. **Never duplicate data-fetching logic** — all fetching goes through `usePortfolioData.js`.
3. **Never put the president password in a component** — it lives only in `auth.js`.
4. **Keep components small and focused** — one responsibility per component.
5. **Add a comment** at the top of any file that needs to be updated when portfolios change.
6. **Test the CSV parsing** — Google Sheets CSV export has quirks (trailing commas, blank rows). Handle them gracefully.
7. **Mobile first** — build layouts for mobile, then scale up to desktop.

---

## How to Run Locally
```bash
npm install
npm run dev
```

## How to Deploy
Push to GitHub → auto-deploys to Netlify (configure Netlify to watch the main branch).

---

## Maintenance Notes (for Victoria)
- To add a new portfolio: add its CSV URL and metadata to `portfolios.js` — nothing else needs to change.
- To change the president password: update `auth.js` and redeploy.
- If a portfolio's Sheet URL changes (e.g. Sheet was remade): update the URL in `portfolios.js`.
- Use `/clear` between Claude Code sessions to avoid context bleed.
