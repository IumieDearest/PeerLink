# PeerLink – notes for Claude Code

## Project
PeerLink: peer tutoring matching system for USPF Basic Education (JHS/SHS), a Web Systems 2 course project.
- Front end (this folder): React 18 + Vite + Tailwind CSS 3 + React Router 6. Converted from a Google Stitch prototype.
- Back end: `../backend` (Node.js + Express, Supabase for database and auth). See `backend/README.md` for endpoints and setup. Deploy on Vercel/Netlify + Supabase.
- Roles: tutee, tutor, both, faculty coordinator. School emails must end with `@uspf.edu.ph`.

## How to work in this repo
- Run: `npm install`, then `npm run dev` (http://localhost:5173). Build: `npm run build`.
- Pages live in `src/pages/` (one per Stitch screen), routes in `src/App.jsx`.
- Fake data lives in `src/data/sampleData.js`. Replace it with API calls; keep the same field names.
- Every place that needs the backend has a `// BACKEND TODO:` comment with the suggested endpoint.
- Theme tokens (colors like `bg-primary`, text styles like `font-headline-lg`) are in `tailwind.config.js`; design rules are in `docs/DESIGN.md`.
- The original Stitch HTML and screenshots are in `docs/stitch-export/` for comparison.

## Code style (important)
The student needs to explain this code to her instructor, so:
- Keep code simple and beginner-friendly: plain `useState`, `fetch`, and functions inside the page component. Avoid extra libraries, custom hooks, context, or clever abstractions unless asked.
- Comment generously in plain English: say what each piece of state and each function does.
- Match the existing Tailwind classes and look from the Stitch design.
