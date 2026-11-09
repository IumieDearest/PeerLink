# PeerLink – Front End (React + Vite + Tailwind)

PeerLink is a peer tutoring matching system for the USPF Basic Education Department (JHS/SHS).
This folder is the **front end**, converted from the Google Stitch prototype
("PeerLink Tutoring System Prototype") into a real React project.

The backend (Node.js/Express + Supabase) lives in `../backend` (see `backend/README.md`).
The pages still use sample data until they are connected to it. Every place that
needs it is marked with a `BACKEND TODO` comment.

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

## 2. Pages (one per Stitch screen)

| URL | File | Stitch screen | What works |
|---|---|---|---|
| `/` | `src/pages/HomePage.jsx` | PeerLink Home / About | FAQ accordion, links to sections |
| `/login` | `src/pages/LoginPage.jsx` | PeerLink Log In | @uspf.edu.ph email check, show/hide password, Forgot Password panel, fake login → Find Tutors |
| `/signup` | `src/pages/SignUpPage.jsx` | PeerLink Sign Up | 3 steps, password strength + match check, grade buttons, role cards, form checks, welcome pop-up |
| `/become-a-tutor` | `src/pages/BecomeTutorPage.jsx` | PeerLink Become a Tutor | Static info page |
| `/find-tutors` | `src/pages/FindTutorsPage.jsx` | Tutee Home / Find Tutors | Search box filters tutor cards, grade buttons, cards open the tutor profile |
| `/tutors/:tutorId` | `src/pages/TutorProfilePage.jsx` | Tutor Profile / Request Session | Subject/venue dropdowns, calendar, time slots, favorites, "Request Sent" pop-up |
| `/tutor-dashboard` | `src/pages/TutorDashboardPage.jsx` | Tutor Dashboard / Requests | Accept / reschedule / decline requests, clickable weekly availability grid, Quick Set |
| `/coordinator` | `src/pages/CoordinatorPage.jsx` | Coordinator Portal / Tutor Approvals | Static for now |

The top navigation bar links between all pages.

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
│   │   └── ScrollToTop.jsx ← scrolls to the top when the page changes
│   ├── data/
│   │   └── sampleData.js   ← FAKE data (tutors, requests, schedule) until the API exists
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

## 4. Adding the backend (next step)

1. Search the project for **`BACKEND TODO`**. Each one says which API call belongs there.
2. The fake lists in `src/data/sampleData.js` show the **shape of the data** each page
   expects (field names). Make your API return the same fields and the pages keep working.
3. Suggested endpoints (from the TODO comments):

| Method | Endpoint | Used by |
|---|---|---|
| POST | `/api/auth/login` | LoginPage |
| POST | `/api/auth/forgot-password` | LoginPage |
| POST | `/api/auth/register` | SignUpPage |
| GET | `/api/tutors?search=&grade=` | FindTutorsPage |
| GET | `/api/tutors/:id` | TutorProfilePage |
| GET | `/api/tutors/:id/availability` | TutorProfilePage, TutorDashboardPage |
| PUT | `/api/tutors/:id/availability` | TutorDashboardPage |
| POST | `/api/session-requests` | TutorProfilePage |
| GET | `/api/tutors/:id/requests?status=pending` | TutorDashboardPage |
| PATCH | `/api/session-requests/:id` | TutorDashboardPage (accept / reschedule / decline) |
| POST | `/api/favorites` | TutorProfilePage |

---

## 5. Things to know

- **Photos** (tutors, students, campus) still load from Stitch's image links
  (`lh3.googleusercontent.com`). They may stop working someday, so download the ones
  you want into `src/assets/` or `public/` and update the `src`.
- The logged-in header always shows **"Mika Santos"**, and the tutor pages always show
  **Carlo Reyes**. That's the Stitch sample data. After login works, swap in the real user.
- The latest Stitch update ("update screens based on review notes") **failed to generate**
  in Stitch, so these pages are the version from before those notes.
