-- =====================================================================
-- PeerLink database tables
-- ---------------------------------------------------------------------
-- How to use: Supabase dashboard -> SQL Editor -> New query ->
-- paste this whole file -> Run. Do this once for a new project.
--
-- Supabase Auth already has its own table (auth.users) that stores
-- emails and safely hashed passwords. Our tables below store the rest.
--
--   profiles          one row per user (students and coordinators)
--   tutor_profiles    extra details for students who applied to tutor
--   session_requests  tutoring requests from a tutee to a tutor
--   favorites         tutors a student saved
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. profiles: one row per user
-- ---------------------------------------------------------------------
create table profiles (
  -- Same id as the login account in auth.users. If the login account is
  -- deleted, this row is deleted too ("on delete cascade").
  id               uuid primary key references auth.users(id) on delete cascade,
  full_name        text not null,
  email            text not null unique,
  -- tutee = gets help, tutor = gives help, both = does both,
  -- coordinator = faculty member who approves tutors (set by hand, never by sign-up)
  role             text not null check (role in ('tutee', 'tutor', 'both', 'coordinator')),
  -- Same values as the grade buttons on the Sign Up page (empty for coordinators)
  grade            text check (grade in ('Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 SHS', 'Grade 12 SHS')),
  strand           text,          -- section (JHS) or strand (SHS), e.g. 'St. Jude' or 'STEM'
  -- DepEd Learner Reference Number: exactly 12 digits. This is private data
  -- under RA 10173, so the API only ever shows it to coordinators.
  lrn              text unique check (lrn ~ '^[0-9]{12}$'),
  guardian_consent boolean not null default false,
  photo_url        text,
  created_at       timestamptz not null default now(),

  -- Students must have a grade and an LRN. Coordinators don't need them.
  check (role = 'coordinator' or (grade is not null and lrn is not null))
);


-- ---------------------------------------------------------------------
-- 2. tutor_profiles: tutor application + tutor details
--    A row is created when a student applies. The tutor only appears on
--    the Find Tutors page after a coordinator sets status = 'approved'.
-- ---------------------------------------------------------------------
create table tutor_profiles (
  -- Same id as the student's row in profiles (one-to-one link)
  id                 uuid primary key references profiles(id) on delete cascade,
  -- pending  = needs a coordinator's review
  -- approved = a tutor that tutees can see
  -- waiting  = the coordinator asked the student for more info
  -- declined = not approved (the student can apply again)
  status             text not null default 'pending' check (status in ('pending', 'approved', 'waiting', 'declined')),
  gwa                numeric(5, 2) not null check (gwa between 0 and 100),   -- e.g. 94.50
  topics             text[] not null default '{}',   -- subjects they can tutor, e.g. {Biology,Chemistry}
  -- Smaller lessons the search bar can also find, e.g. {"Cell Division",Photosynthesis}
  lessons            text[] not null default '{}',
  bio                text,                            -- short intro shown on the tutor card
  -- Answers from the application form
  subject_grades     jsonb not null default '[]',     -- [ { "name": "Biology", "grade": 95 }, ... ]
  help_grades        text[] not null default '{}',    -- grade levels they can help, e.g. {"Grade 7","Grade 8"}
  available_days     text[] not null default '{}',    -- e.g. {Monday,Friday}
  available_times    text[] not null default '{}',    -- e.g. {"3:00 - 4:00 PM"}
  preferred_place    text,                            -- empty = no preference
  application_reason text,                            -- why they want to tutor
  teacher_name       text,                            -- the teacher who can recommend them
  -- The coordinator's checklist. Teachers don't have their own page yet, so for now
  -- these three are changed by hand in Supabase (Table Editor -> tutor_profiles).
  average_verified        boolean not null default false,
  recommendation_received boolean not null default false,
  teacher_comment         text,
  specialty_label    text,                            -- e.g. 'Top Math & Science Peer'
  specialty_icon     text,                            -- Material Symbols icon name, e.g. 'psychology'
  -- Weekly availability grid, saved exactly the way the Tutor Dashboard uses it:
  -- [ { "time": "3:00 - 4:00 PM", "cells": [ { "available": true, "label": "" }, ... 5 weekdays ] }, ... ]
  weekly_schedule    jsonb,
  review_note        text,                            -- the coordinator's question or message to the student
  reviewed_at        timestamptz,
  -- true = approving changed the student's role from 'tutee' to 'both'.
  -- "Undo" uses this to know if it should change the role back.
  role_changed       boolean not null default false,
  created_at         timestamptz not null default now()   -- when the application was sent
);


-- ---------------------------------------------------------------------
-- 3. session_requests: a tutee asks a tutor for a session
-- ---------------------------------------------------------------------
create table session_requests (
  id            uuid primary key default gen_random_uuid(),
  -- Both columns point to the profiles table, so each link gets a name.
  -- The API code uses these names to tell Supabase which person to load
  -- (for example in routes/coordinator.js).
  tutee_id      uuid not null constraint session_requests_tutee_id_fkey references profiles(id) on delete cascade,
  tutor_id      uuid not null constraint session_requests_tutor_id_fkey references profiles(id) on delete cascade,
  subject       text not null,      -- e.g. 'General Mathematics (Grade 9)'
  topic         text not null,      -- e.g. 'Factoring Quadratic Trinomials'
  venue         text not null,      -- e.g. 'JHS Library Table 4'
  session_date  date not null,      -- e.g. 2026-11-11
  time_slot     text not null,      -- e.g. '3:00 - 4:00 PM'
  notes         text,               -- message from the tutee
  is_priority   boolean not null default false,   -- "upcoming exam" flag
  -- How a request moves:
  --   pending     -> accepted / rescheduled / declined   (the tutor decides)
  --   rescheduled -> accepted                            (the tutee agrees to the new time)
  --   accepted    -> pending                             (the tutor presses "Undo")
  --   pending, rescheduled or accepted -> canceled       (either person)
  status        text not null default 'pending'
                check (status in ('pending', 'accepted', 'rescheduled', 'declined', 'canceled')),
  proposed_time text,               -- new time suggested by the tutor when rescheduling
  decline_note  text,               -- optional message when declining
  rating        smallint check (rating between 1 and 5),   -- stars from the tutee after the session
  feedback      text,               -- optional comment with the rating
  feedback_tags text[] not null default '{}',   -- quick tags with the rating, e.g. {Patient,"On time"}
  created_at    timestamptz not null default now()
);

-- A tutor can't have two ACCEPTED sessions on the same date and time slot.
create unique index one_accepted_session_per_slot
  on session_requests (tutor_id, session_date, time_slot)
  where status = 'accepted';


-- ---------------------------------------------------------------------
-- 4. favorites: tutors a student bookmarked ("Save to Favorites")
-- ---------------------------------------------------------------------
create table favorites (
  tutee_id   uuid not null references profiles(id) on delete cascade,
  tutor_id   uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (tutee_id, tutor_id)    -- the same tutor can only be saved once per student
);


-- ---------------------------------------------------------------------
-- 5. Security: Row Level Security (RLS)
-- ---------------------------------------------------------------------
-- Supabase lets anyone who has the public "anon" key read tables straight
-- from the browser. We don't want that: student data must go through our
-- Express API, which checks who is asking. Turning RLS on WITHOUT adding
-- any policies blocks all of that direct access. Our server uses the
-- service-role key, which is allowed to skip RLS.
alter table profiles         enable row level security;
alter table tutor_profiles   enable row level security;
alter table session_requests enable row level security;
alter table favorites        enable row level security;
