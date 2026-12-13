# PeerLink – Front End (React + Vite + Tailwind)

PeerLink is a peer tutoring matching system for the USPF Basic Education Department (JHS/SHS).
This folder is the **front end**, converted from the Google Stitch prototype
("PeerLink Tutoring System Prototype") into a real React project.

The backend (Node.js/Express + Supabase) lives in `../backend` (see `backend/README.md`).
Authentication, tutor search and profiles, session requests, tutor request handling,
and coordinator application review use the live API. Other pages may still use prototype data.

---

## 1. How to run it

You need **Node.js 18 or newer** (check with `node -v`).

```bash
npm install      # first time only: downloads React, Vite, Tailwind...
npm run dev      # starts the site at http://localhost:5173
```

Other commands:

```bash
npm run build    # makes the final website in the dist/ folder
npm run preview  # opens the built version to double-check it
```

---

## 2. Pages

A dash (–) means the page is new and was not part of the Stitch prototype.

| URL | File | Stitch screen | What works |
|---|---|---|---|
| `/` | `src/pages/HomePage.jsx` | PeerLink Home / About | FAQ accordion, links to sections |
| `/login` | `src/pages/LoginPage.jsx` | PeerLink Log In | API login, token persistence, `/api/auth/me`, and role-based routing |
| `/signup` | `src/pages/SignUpPage.jsx` | PeerLink Sign Up | API registration and server field errors |
| `/become-a-tutor` | `src/pages/Tutee/BecomeTutorPage.jsx` | PeerLink Become a Tutor | Info page. Its apply buttons open the application form |
| `/become-a-tutor/apply` | `src/pages/Tutee/TutorApplicationPage.jsx` | – | Authenticated 3-step form submits applications for coordinator review |
| `/find-tutors` | `src/pages/Tutee/FindTutorsPage.jsx` | Tutee Home / Find Tutors | Live `/api/tutors` search, filters, sorting, and next session |
| `/tutors/:tutorId` | `src/pages/Tutee/TutorProfilePage.jsx` | Tutor Profile / Request Session | Live tutor details and availability, favorites, and session-request submission |
| `/my-sessions` | `src/pages/Tutee/MySessionsPage.jsx` | – | Live sessions and requests, cancel, accept a proposed time, and rate |
| `/sessions/:sessionId/rate` | `src/pages/Tutee/RateSessionPage.jsx` | – | Saves ratings, tags, and comments through the API |
| `/tutor-dashboard` | `src/pages/Tutor/TutorDashboardPage.jsx` | Tutor Dashboard / Requests | Live requests, stats and availability; accept, reschedule, decline, and undo |
| `/coordinator` | `src/pages/Coordinator/CoordinatorPage.jsx` | Coordinator Portal / Tutor Approvals | Live program stats, applications, and recent sessions |
| `/coordinator/applications/:applicationId` | `src/pages/Coordinator/ApplicationReviewPage.jsx` | – | Loads application details and submits approve, request-info, decline, or undo decisions |
| `/profile` | `src/pages/ProfilePage.jsx` | – | Edit your info, change password, switch between Tutee and Tutor mode (Carlo only) |
| any other URL | `src/pages/NotFoundPage.jsx` | – | "We can't find that page" message |

The logged-in pages share one top bar (`Navbar`) and, on phones, one bottom tab bar (`BottomNav`).
Each page passes its role (`tutee`, `tutor` or `coordinator`), which decides the links and the user shown.
Only tutees see "Become a Tutor": in the top bar, in the menu under their name, on their Profile
page, and as the "Be a Tutor" tab on phones. Tutors don't need to apply.
Click your name at the top right to open your Profile. Tutees and tutors also have a Profile tab on phones.
To see another role, open its page directly: `/find-tutors`, `/tutor-dashboard` or `/coordinator`.

---

## 3. Folder guide

```
peerlink-frontend/
├── index.html              ← loads the fonts + the React app
├── tailwind.config.js      ← PeerLink colors, text sizes, spacing (from Stitch)
├── src/
│   ├── main.jsx            ← starts React
│   ├── App.jsx             ← the list of pages (routes)
│   ├── index.css           ← Tailwind + global styles
│   ├── pages/              ← one file per screen (see table above)
│   ├── components/
│   │   ├── Navbar.jsx      ← top bar on every logged-in page
│   │   ├── BottomNav.jsx   ← bottom tab bar (phones only)
│   │   ├── prepareLinks.js ← gets the nav links ready (for example, hides "Become a Tutor" from tutors)
│   │   ├── findCurrentLink.js ← decides which nav link is highlighted
│   │   ├── Footer.jsx      ← school info at the bottom of the newer pages
│   │   ├── Toast.jsx       ← small pop-up message that hides after 4 seconds
│   │   ├── FieldError.jsx  ← red error message under a form field
│   │   ├── daysAgoText.js  ← turns 2 into "2 days ago"
│   │   └── ScrollToTop.jsx ← scrolls to the top (or to a #section) when a link is clicked
│   ├── data/
│   │   └── sampleData.js   ← FAKE data, also used as a pretend database (see part 5)
│   └── assets/             ← PeerLink logo images
└── docs/
    ├── DESIGN.md           ← Stitch design system notes (colors, fonts, rules)
    └── stitch-export/      ← the original Stitch HTML + screenshots, for reference
```

### Styling
All pages use Tailwind classes with the Stitch theme, e.g. `bg-primary` (navy),
`bg-secondary-container` (amber), `text-on-surface`, `font-headline-lg`.
The full list is in `tailwind.config.js`.

Icons are Google **Material Symbols**: `<span className="material-symbols-outlined">school</span>`.
Find icon names at https://fonts.google.com/icons.

---

## 4. Backend connection and endpoints

The frontend defaults to `http://localhost:5000`. To use another API host, set
`VITE_API_URL` in `frontend/.env` (for example `VITE_API_URL=https://peerlink-api.example.com`).
For backend and Supabase setup, see `../backend/README.md`. Search for **`BACKEND TODO`**
to find controls and pages that still need API integration.

The connected flows use these endpoints:

| Method | Endpoint | Used by |
|---|---|---|
| POST, GET | `/api/auth/login`, `/api/auth/me` | LoginPage, AuthProvider |
| POST | `/api/auth/forgot-password` | LoginPage |
| POST | `/api/auth/register` | SignUpPage |
| GET | `/api/tutors?search=&grade=&sort=` | FindTutorsPage |
| GET | `/api/tutors/:id` | TutorProfilePage |
| GET | `/api/tutors/:id/availability` | TutorProfilePage, TutorDashboardPage |
| PUT | `/api/tutors/:id/availability` | TutorDashboardPage |
| POST | `/api/session-requests` | TutorProfilePage |
| GET | `/api/tutors/:id/requests` | TutorDashboardPage |
| GET | `/api/tutors/:id/stats` | TutorDashboardPage (service hours and rating) |
| PATCH | `/api/session-requests/:id` | TutorDashboardPage (accept / undo / reschedule / decline), MySessionsPage (cancel / accept a new time) |
| GET | `/api/session-requests/mine` | TutorDashboardPage, MySessionsPage, FindTutorsPage, RateSessionPage |
| POST | `/api/sessions/:id/rating` | RateSessionPage |
| POST | `/api/tutor-applications` | TutorApplicationPage |
| GET | `/api/coordinator/applications?status=pending` or `?status=all` | CoordinatorPage, ApplicationReviewPage |
| GET | `/api/coordinator/sessions` | CoordinatorPage |
| GET | `/api/coordinator/stats` | CoordinatorPage |
| GET, PATCH | `/api/tutor-applications/:id` | ApplicationReviewPage |
| POST | `/api/favorites` | TutorProfilePage |
| DELETE | `/api/favorites/:tutorId` | TutorProfilePage |

---

## 5. Things to know

- **Remaining prototype data:** screens and controls not yet connected may still read from
  `sampleData.js`; those changes are temporary and reset when the page is refreshed.
- **Photos** (tutors, students, campus) still load from Stitch's image links
  (`lh3.googleusercontent.com`). They may stop working someday, so download the ones
  you want into `src/assets/` or `public/` and update the `src`.
- The latest Stitch update ("update screens based on review notes") **failed to generate**
  in Stitch, so these pages are the version from before those notes.
