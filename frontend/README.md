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

## 2. Pages

A dash (–) means the page is new and was not part of the Stitch prototype.

| URL | File | Stitch screen | What works |
|---|---|---|---|
| `/` | `src/pages/HomePage.jsx` | PeerLink Home / About | FAQ accordion, links to sections |
| `/login` | `src/pages/LoginPage.jsx` | PeerLink Log In | @uspf.edu.ph email check, show/hide password, Forgot Password panel, fake login → Find Tutors |
| `/signup` | `src/pages/SignUpPage.jsx` | PeerLink Sign Up | 3 steps, password strength + match check, grade buttons, role cards, error messages under each field, welcome pop-up |
| `/become-a-tutor` | `src/pages/BecomeTutorPage.jsx` | PeerLink Become a Tutor | Info page. Its apply buttons open the application form |
| `/become-a-tutor/apply` | `src/pages/TutorApplicationPage.jsx` | – | 3-step application form, error messages under each field, "Application submitted" screen |
| `/find-tutors` | `src/pages/FindTutorsPage.jsx` | Tutee Home / Find Tutors | Search box, grade menu and topic buttons filter the tutor cards, sort by rating, next session (opens My Sessions), cards open the tutor profile or its request form |
| `/tutors/:tutorId` | `src/pages/TutorProfilePage.jsx` | Tutor Profile / Request Session | Subject/venue dropdowns, calendar, time slots, favorites, "Request Sent" pop-up, Toast messages. New requests show up in My Sessions |
| `/my-sessions` | `src/pages/MySessionsPage.jsx` | – | Upcoming, Pending and Past tabs with counts, cancel (asks first), accept a new time, rate a session |
| `/sessions/:sessionId/rate` | `src/pages/RateSessionPage.jsx` | – | 1 to 5 stars, quick tags, comment |
| `/tutor-dashboard` | `src/pages/TutorDashboardPage.jsx` | Tutor Dashboard / Requests | Requests come first: accept, suggest another time, or decline with a note. Cards for upcoming sessions, service hours and rating, clickable weekly availability grid, Quick Set, Toast messages (with Undo after accepting) |
| `/coordinator` | `src/pages/CoordinatorPage.jsx` | Coordinator Portal / Tutor Approvals | Overview: program numbers, applications to review, recent sessions (with the full log), things that need attention, most requested subjects |
| `/coordinator/applications/:applicationId` | `src/pages/ApplicationReviewPage.jsx` | – | Read an application, then approve it, ask for more info or decline it. Undo, and open the next application |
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
| GET | `/api/tutors?search=&grade=&sort=` | FindTutorsPage |
| GET | `/api/tutors/:id` | TutorProfilePage |
| GET | `/api/tutors/:id/availability` | TutorProfilePage, TutorDashboardPage |
| PUT | `/api/tutors/:id/availability` | TutorDashboardPage |
| POST | `/api/session-requests` | TutorProfilePage |
| GET | `/api/tutors/:id/requests?status=pending` | TutorDashboardPage |
| GET | `/api/tutors/:id/requests?status=accepted&upcoming=true` | TutorDashboardPage ("Coming up") |
| GET | `/api/tutors/:id/stats` | TutorDashboardPage (service hours and rating) |
| PATCH | `/api/session-requests/:id` | TutorDashboardPage (accept / undo / reschedule / decline), MySessionsPage (cancel / accept a new time) |
| GET | `/api/session-requests/mine` | MySessionsPage, FindTutorsPage (next session), RateSessionPage |
| POST | `/api/sessions/:id/rating` | RateSessionPage |
| POST | `/api/tutor-applications` | TutorApplicationPage |
| GET, PUT | `/api/users/me` | ProfilePage, Navbar |
| PUT | `/api/users/me/password` | ProfilePage |
| GET | `/api/coordinator/applications?status=pending` | CoordinatorPage |
| GET | `/api/coordinator/sessions` | CoordinatorPage |
| GET | `/api/coordinator/stats` | CoordinatorPage |
| GET, PATCH | `/api/tutor-applications/:id` | ApplicationReviewPage |
| POST | `/api/favorites` | TutorProfilePage |
| DELETE | `/api/favorites/:tutorId` | TutorProfilePage |

---

## 5. Things to know

- **Pretend database:** when you cancel or rate a session, review an application or edit your profile,
  the page changes the item in `sampleData.js` (often with the `updateItem` function), so the other
  pages can see it too. **Refreshing the browser, or typing a new URL, resets everything.** To see the
  changes on another page, use the links and buttons. (The Tutor Dashboard's requests and availability
  grid reset when you leave that page.)
- **One fake user per role:** if Carlo switches to Tutee mode and opens Find Tutors, that page still
  shows Mika. With a real login, it will always be the same person.
- **Photos** (tutors, students, campus) still load from Stitch's image links
  (`lh3.googleusercontent.com`). They may stop working someday, so download the ones
  you want into `src/assets/` or `public/` and update the `src`.
- The Navbar shows one fake user per role (**Mika Santos**, **Carlo Reyes** or **Ms. Elena Fernandez**)
  from `sampleUsers` in `sampleData.js`. After login works, swap in the real user.
- The latest Stitch update ("update screens based on review notes") **failed to generate**
  in Stitch, so these pages are the version from before those notes.
