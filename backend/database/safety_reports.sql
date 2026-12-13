-- ---------------------------------------------------------------------
-- safety_reports: confidential incident reports from the Safety page
-- ---------------------------------------------------------------------
-- HOW TO RUN: Supabase dashboard -> SQL Editor -> New query -> paste this
-- whole file -> Run. (Run it once. It does not change your other tables.)
-- It is also good to copy this into schema.sql so the two stay together.
create table if not exists safety_reports (
  id                uuid primary key default gen_random_uuid(),
  -- Who sent the report. If that account is deleted later, the report stays.
  reporter_id       uuid references profiles(id) on delete set null,
  category          text not null,      -- e.g. 'Harassment or bullying'
  involved_name     text,               -- the peer or tutor involved (optional)
  session_reference text not null,      -- e.g. 'Nov 12, 2026 - LRC Table #4'
  urgency           text not null default 'standard'
                    check (urgency in ('standard', 'immediate')),
  description       text not null,
  is_confidential   boolean not null default true,   -- the reporter's name stays private from peers and tutors
  -- How a report moves:  new -> reviewing -> resolved
  status            text not null default 'new'
                    check (status in ('new', 'reviewing', 'resolved')),
  coordinator_note  text,               -- private notes from the coordinator
  reviewed_by       uuid references profiles(id) on delete set null,
  reviewed_at       timestamptz,
  created_at        timestamptz not null default now()
);

-- Makes "newest reports first" and "reports by status" fast
create index if not exists safety_reports_status_created_idx on safety_reports (status, created_at desc);
create index if not exists safety_reports_reporter_idx on safety_reports (reporter_id, created_at desc);

-- Same security rule as the other tables: no direct access from the browser.
-- Only our Express API (service-role key) can read or write it.
alter table safety_reports enable row level security;
