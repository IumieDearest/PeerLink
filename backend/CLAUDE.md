# PeerLink back end – notes for Claude Code

## Project
API for PeerLink (USPF JHS/SHS peer tutoring, Web Systems 2 course project).
Node.js + Express 5 (ES modules) + Supabase (PostgreSQL + Auth). Front end is in `../frontend`.

## How to work in this folder
- Setup and endpoint list: `README.md`. Tables: `database/schema.sql`. Demo data: `npm run seed`.
- Run: `npm run dev` (http://localhost:5000, restarts on save).
- One file per endpoint group in `src/routes/`. Shared helpers and the response formatters are in `src/helpers.js`.
- Responses keep the same field names as `frontend/src/data/sampleData.js` so the pages can switch with few changes.
- `supabase` (service role) does all database work; `supabaseAuth` (anon key) is only for signUp / signInWithPassword / resetPasswordForEmail. Never sign in on the service-role client.
- Routes `throw` Supabase errors and the error handler in `server.js` answers `500`. Expected problems return `{ error: '...' }` with 400/401/403/404/409.
- Every route except register/login/forgot-password needs `requireLogin`. Never return `lrn` except to coordinators (RA 10173).

## Code style (important)
The student needs to explain this code to her instructor, so:
- Keep code simple and beginner-friendly: plain async route functions, `if` checks, no extra libraries or clever abstractions unless asked.
- Comment generously in plain English: what each route does, its body/response, and why each check exists.
