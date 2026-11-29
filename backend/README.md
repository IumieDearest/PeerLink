# PeerLink – Back End (Node.js + Express + Supabase)

This folder is the **API** for PeerLink. The React front end (in `../frontend`) sends
requests here, and this server reads and saves data in a **Supabase** (PostgreSQL) database.

```
React page  ──fetch()──▶  Express API (this folder)  ──▶  Supabase (database + logins)
            ◀───JSON────                              ◀──
```

---

## 1. Folder guide

```
backend/
├── .env.example            ← copy to .env and add your Supabase keys
├── database/
│   └── schema.sql          ← creates the tables (run once in Supabase)
├── scripts/
│   └── seed.js             ← adds demo people/sessions (npm run seed)
└── src/
    ├── server.js           ← starts Express, connects all the routes
    ├── supabaseClient.js   ← the connection to Supabase
    ├── helpers.js          ← small shared functions (dates, formatting...)
    ├── middleware/
    │   └── auth.js         ← checks the login token on each request
    └── routes/             ← one file per group of endpoints
        ├── auth.js               /api/auth/...
        ├── tutors.js             /api/tutors/...
        ├── sessionRequests.js    /api/session-requests/...
        ├── favorites.js          /api/favorites/...
        ├── tutorApplications.js  /api/tutor-applications/...
        └── coordinator.js        /api/coordinator/...
```

---

## 2. First-time setup

You need **Node.js 22 or newer** (check with `node -v`) and a free **Supabase** account (https://supabase.com).

1. **Create a Supabase project** (any name, e.g. "peerlink"). Pick a region near the
   Philippines (e.g. Singapore).
2. **Create the tables:** in the Supabase dashboard open **SQL Editor → New query**,
   paste everything from `database/schema.sql`, and press **Run**.
3. **Auth settings** (Supabase dashboard → **Authentication**):
   - While testing, turn **off** "Confirm email" (under Sign In / Providers → Email).
     Otherwise every new account must click an email link first, and Supabase's free
     email sender only sends a few emails per hour.
   - Under **URL Configuration → Redirect URLs**, add `http://localhost:5173/reset-password`
     (the page the "forgot password" email opens).
4. **Add your keys:** copy `.env.example` to a new file called `.env`, then fill in the
   values from **Project Settings → API Keys** (and the project URL). Never upload `.env`
   to GitHub; it's already in `.gitignore`.
5. **Install, add demo data, and start:**

   ```bash
   npm install      # first time only
   npm run seed     # adds the demo accounts below (safe to run again)
   npm run dev      # starts the API at http://localhost:5000
   ```

   Open http://localhost:5000/api/health. You should see `{"status":"ok", ...}`.

### If something goes wrong

| What you see | What it means and how to fix it |
|---|---|
| `Failed running 'src/server.js'. Waiting for file changes...` | The server stopped because of an error. **The real reason is in the lines above this message.** |
| `The PeerLink API cannot start yet` | Your `.env` is missing or not filled in (step 4). After saving it, press **Ctrl+C** and run `npm run dev` again. The server doesn't notice changes to `.env` by itself. |
| It still says settings are missing, but you filled them in | Check the file is named `.env`, not `.env.txt` (Windows hides the `.txt`), and is inside the `backend` folder. Then press **Ctrl+C** and start it again. |
| `EADDRINUSE ... 5000` | Port 5000 is already in use, usually by another terminal running this server. Close that one first. |
| `Seeding failed: ...` | Make sure you ran `database/schema.sql` in Supabase (step 2) and that your keys are correct. |

---

## 3. Demo accounts (from `npm run seed`)

All demo accounts use the password **`PeerLink2026`**.

| Email | Who | Role |
|---|---|---|
| `demo.mika.santos@uspf.edu.ph` | Mika Santos, Grade 9 | Tutee |
| `demo.bea.ramos@uspf.edu.ph` | Bea Ramos, Grade 8 | Tutee |
| `demo.carlo.reyes@uspf.edu.ph` | Carlo Reyes, Grade 11 STEM | Approved tutor (has 2 pending requests) |
| `demo.angelica.villanueva@uspf.edu.ph` | Angelica Villanueva, Grade 12 ABM | Approved tutor |
| `demo.joaquin.delacruz@uspf.edu.ph` | Joaquin Dela Cruz, Grade 10 | Approved tutor |
| `demo.mark.tan@uspf.edu.ph` | Mark Anthony Tan | Tutor applicant (pending) |
| `demo.chloe.alcantara@uspf.edu.ph` | Chloe Alcantara | Tutor applicant (pending) |
| `demo.joshua.rivera@uspf.edu.ph` | Joshua Rivera | Tutor applicant (pending) |
| `demo.coordinator@uspf.edu.ph` | David Aranas | Faculty coordinator |

**Making a real coordinator:** coordinators can't sign up by themselves (that would let any
student approve tutors). Sign up normally, then in Supabase open **Table Editor → profiles**
and change that person's `role` to `coordinator`.

---

## 4. How it works (the big ideas)

1. **Logging in gives a token.** `POST /api/auth/login` checks the email and password with
   Supabase Auth and returns a `token`. The React app saves it and sends it with every other
   request in a header: `Authorization: Bearer <token>`.
2. **Middleware checks the token.** `requireLogin` (in `middleware/auth.js`) runs before
   each protected route. It asks Supabase whether the token is valid, loads the user's
   profile, and puts it in `req.user`. No token means `401 Please log in first`.
3. **The server checks everything again.** The React pages already check the forms, but
   anyone can call an API directly, so every route re-checks its input (school email,
   12-digit LRN, dates, who owns the request, and so on).
4. **Only the server can touch the database.** `schema.sql` turns on Row Level Security
   with no policies, which blocks direct access from browsers. This server uses the
   secret service-role key, so all student data has to go through the checks in this API.
5. **Private data stays private (RA 10173).** Every tutor/session endpoint needs a login,
   and the LRN is never sent back to students. Only coordinators see it.
6. **Errors always look the same:** `{ "error": "A message you can show the user" }`, with
   status `400` (bad input), `401` (not logged in), `403` (not allowed), `404` (not found),
   `409` (conflict, e.g. already exists or already booked) or `500` (server problem).

---

## 5. Endpoints

| Method | Endpoint | Who can call it | Used by |
|---|---|---|---|
| POST | `/api/auth/register` | anyone | SignUpPage |
| POST | `/api/auth/login` | anyone | LoginPage |
| POST | `/api/auth/forgot-password` | anyone | LoginPage |
| POST | `/api/auth/reset-password` | token from the reset email | a reset-password page (not built yet) |
| GET | `/api/auth/me` | logged in | header name, choosing the page after login |
| GET | `/api/tutors?search=&grade=` | logged in | FindTutorsPage |
| GET | `/api/tutors/:id` | logged in | TutorProfilePage |
| GET | `/api/tutors/:id/availability` | logged in | TutorProfilePage, TutorDashboardPage |
| PUT | `/api/tutors/:id/availability` | that tutor | TutorDashboardPage |
| GET | `/api/tutors/:id/requests?status=pending` | that tutor, coordinators | TutorDashboardPage |
| POST | `/api/session-requests` | students | TutorProfilePage |
| GET | `/api/session-requests/mine` | logged in | a "My Sessions" list |
| PATCH | `/api/session-requests/:id` | the tutor or tutee of that request | TutorDashboardPage |
| POST | `/api/session-requests/:id/rating` | the tutee, after the session | (future rating form) |
| GET | `/api/favorites` | logged in | TutorProfilePage |
| POST | `/api/favorites` | logged in | TutorProfilePage |
| DELETE | `/api/favorites/:tutorId` | logged in | TutorProfilePage |
| POST | `/api/tutor-applications` | students | BecomeTutorPage (form not built yet) |
| GET | `/api/tutor-applications/mine` | logged in | BecomeTutorPage |
| GET | `/api/coordinator/applications?status=pending` | coordinators | CoordinatorPage |
| PATCH | `/api/coordinator/applications/:id` | coordinators | CoordinatorPage |
| GET | `/api/coordinator/sessions?status=` | coordinators | CoordinatorPage |
| GET | `/api/coordinator/stats` | coordinators | CoordinatorPage |

The exact request body for each endpoint is written in a comment above its code in
`src/routes/`. The responses use **the same field names as `frontend/src/data/sampleData.js`**
(`name`, `gradeInfo`, `rating`, `specialty`, `studentName`, `rescheduleOptions`, ...), so the
pages can switch from sample data to real data with few changes.

**Session request statuses:**

```
pending ──tutor──▶ accepted
        ──tutor──▶ rescheduled ──tutee agrees──▶ accepted
        ──tutor──▶ declined
pending / rescheduled / accepted ──either person──▶ canceled
```

A tutor can't accept two sessions on the same date and time (the API answers `409`).

---

## 6. Connecting the React pages

Put the API address in `frontend/.env` (copy `frontend/.env.example`):
`VITE_API_URL=http://localhost:5000`

**Logging in (LoginPage.jsx, inside `handleLogin`):**

```js
const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password, rememberMe }),
});
const result = await response.json();

if (!response.ok) {
  alert(result.error); // e.g. "Wrong email or password."
  setIsLoggingIn(false);
  return;
}

// Save the token: localStorage = stay logged in, sessionStorage = until the browser closes
const storage = rememberMe ? localStorage : sessionStorage;
storage.setItem('token', result.token);

// Open the right page for this user
if (result.user.role === 'coordinator') navigate('/coordinator');
else if (result.user.tutorStatus === 'approved') navigate('/tutor-dashboard');
else navigate('/find-tutors');
```

**Any page that needs the logged-in user (send the token):**

```js
const token = localStorage.getItem('token') || sessionStorage.getItem('token');

const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/tutors?search=${encodeURIComponent(searchText)}&grade=${encodeURIComponent(selectedGrade)}`,
  { headers: { Authorization: `Bearer ${token}` } }
);
const tutors = await response.json();
```

**Small changes the pages will need:**

- **Ids are now long UUIDs** (like `c0a8012e-7d3b-...`) instead of `carlo-reyes`. The tutor
  cards already link with `tutor.id`, so those links keep working.
- **Tutor Dashboard:** it needs the tutor's own id for `/api/tutors/:id/requests`. Get it
  from `GET /api/auth/me` (the `id` field).
- **Request form:** send the readable labels (`chosenSubject.label`, `chosenVenue.short`)
  instead of the codes `'math9'`/`'lib'`, and write the date with two digits:
  `` `2026-11-${String(selectedDay).padStart(2, '0')}` ``.
- **Accept / reschedule / decline** use `PATCH /api/session-requests/:id` with
  `{ status: 'accepted' }`, `{ status: 'rescheduled', newTime }` or
  `{ status: 'declined', note: declineNote }`.
- **Photos can be empty** (`photo: null`). Show the `initials` field in a circle instead
  (the design already calls for "avatar with initials").

---

## 7. Things to know

- **Login tokens last 1 hour** (Supabase's default). After that the API answers
  `401 Your session has expired`, so send the user back to the log-in page. You can make
  tokens last longer in the Supabase dashboard (access token / JWT expiry setting).
- **"Confirm email":** turn it back on before real students use the app. Supabase's free
  email sender has a very low limit, so you will also need to set up your own SMTP email
  service (Authentication → Emails).
- **Not built yet in the front end:** the reset-password page, the tutor application form,
  and a rating form. Their API endpoints are ready.
- **Rescheduling** suggests other free hours on the **same day** (`rescheduleOptions`).
- **Deploying:** the database is already online in Supabase. The API can be hosted on a
  service such as Render or Vercel. Set the same `.env` values there, and set `FRONTEND_URL`
  to your real front-end address.
