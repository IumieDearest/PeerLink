// scripts/seed.js
// ---------------------------------------------------------------
// Fills the database with demo data from the Stitch design
// (Carlo, Angelica, Joaquin, Mika, ...) so you can try PeerLink right away.
//
//   npm run seed
//
// Safe to run again: it first deletes the old demo accounts, and
// "on delete cascade" removes everything that belonged to them.
//
// Every demo account uses the same password: PeerLink2026
// ---------------------------------------------------------------
import 'dotenv/config';
import { supabase } from '../src/supabaseClient.js';
import { TIME_ROWS, todayInManila } from '../src/helpers.js';

const DEMO_PASSWORD = 'PeerLink2026';

// ===== Availability grids =====

function busy(label) {
  return { available: false, label: label };
}
function free() {
  return { available: true, label: '' };
}

// Carlo's grid from the Tutor Dashboard design (same as frontend sampleData.js)
const carloSchedule = [
  { time: '12:00 - 1:00 PM', cells: [busy('Lunch / Break'), busy('Lunch / Break'), busy('Lunch / Break'), busy('Lunch / Break'), busy('Lunch / Break')] },
  { time: '1:00 - 2:00 PM', cells: [busy('STEM Physics'), busy('STEM Calculus'), busy('STEM Physics'), busy('STEM Calculus'), busy('Homeroom / PE')] },
  { time: '2:00 - 3:00 PM', cells: [busy('Chemistry Lab'), busy('Oral Comm'), busy('Chemistry Lab'), busy('Oral Comm'), busy('Club Meeting')] },
  { time: '3:00 - 4:00 PM', cells: [free(), free(), free(), free(), busy('Dismissal Study')] },
  { time: '4:00 - 5:00 PM', cells: [free(), free(), free(), free(), free()] },
  { time: '5:00 - 6:00 PM', cells: [free(), busy('Campus Commute'), free(), busy('Campus Commute'), busy('Weekend Close')] },
];

// A simple grid: free from 3:00 to 5:00 PM on the given days (0 = Monday ... 4 = Friday)
function afternoonSchedule(freeDays) {
  return TIME_ROWS.map((time, rowIndex) => ({
    time: time,
    cells: [0, 1, 2, 3, 4].map((dayIndex) => {
      if (rowIndex === 0) return busy('Lunch / Break');
      if ((rowIndex === 3 || rowIndex === 4) && freeDays.includes(dayIndex)) return free();
      return busy('Class');
    }),
  }));
}

// ===== Demo people =====
// `tutor` is only there for students who applied to be tutors.

const people = [
  {
    key: 'carlo',
    fullName: 'Carlo Reyes',
    email: 'demo.carlo.reyes@uspf.edu.ph',
    role: 'both',
    grade: 'Grade 11 SHS',
    strand: 'STEM',
    lrn: '100000000001',
    photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCppmjiL5yR8wqaWbxPkGjvo7bCHWrCIdyDOPpFmxYtSFLirZHUu8g2VcZsa3RV8qkvqygQC7WOO4Ft3St3G5x23XL5-_eW6C4oJXqsVxRlZdfk9qKBF9Gb44Bm5Seln-Re-BTcsrG5UlsxoLgmbflNFsEp4jK0KZLGRoHSwjuO98BfbZDeet9rLHpPL2cnH1hI0Y9fgpDftqLJGdIhpwuUuTAh20RHRds4_V9uVac',
    tutor: {
      status: 'approved',
      gwa: 96.2,
      topics: ['General Mathematics', 'Biology', 'Chemistry'],
      lessons: ['Quadratic Equations', 'Photosynthesis', 'Cell Division'],
      bio: "Patient, step-by-step explanations. Let's make math formulas actually make sense without the stress! Always happy to review foundational algebra.",
      reason: 'I want to help younger students feel confident in Math and Science.',
      specialtyLabel: 'Top Math & Science Peer',
      specialtyIcon: 'psychology',
      schedule: carloSchedule,
    },
  },
  {
    key: 'angelica',
    fullName: 'Angelica Villanueva',
    email: 'demo.angelica.villanueva@uspf.edu.ph',
    role: 'both',
    grade: 'Grade 12 SHS',
    strand: 'ABM',
    lrn: '100000000002',
    photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbSY6xRbEqC3z12SUrBi9xtT8G-1ZcMWOMOjm__k7ioaVntLC_w9AG8rGiHbhJ_JstzDOT3dIuDs_Sd5Y0yPQlxMJodwQWLFY_Mn3c1yxXpK9sutm3HvnB4FmjbgJ7NjwT8q3h5gKQwA82YtGtgznTL48PdlI1goJi0IwRNz2tuzi4k60mg4RNyOIKgnKDXICT0Gdu_yA471RHtpTluUKfpd-UISQvNlEZIjxAXIg',
    tutor: {
      status: 'approved',
      gwa: 95.1,
      topics: ['Business Math', 'English Grammar', 'Filipino Panitikan'],
      lessons: ['Essay Writing', 'Book Reports'],
      bio: 'Essay structuring, book reports, and practical math calculations are my jam! We can brainstorm and outline drafts together until you feel fully prepared.',
      reason: 'Writing used to scare me too. I want to help others enjoy it.',
      specialtyLabel: 'Essay & Writing Specialist',
      specialtyIcon: 'edit_note',
      schedule: afternoonSchedule([2, 4]), // Wednesday and Friday
    },
  },
  {
    key: 'joaquin',
    fullName: 'Joaquin Dela Cruz',
    email: 'demo.joaquin.delacruz@uspf.edu.ph',
    role: 'tutor',
    grade: 'Grade 10',
    strand: 'St. Therese',
    lrn: '100000000003',
    photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj7-1x5jTpGJ3E7KOFE9wlTLa7sZXjRxXN0l5YUoKg95aZzj3Clxt-pixlTakQYEYOD9x7LAH11U1BT3nqeOxThlOFIIfDGfrQVvl0HazZtrbs-A0xOUpqBCMFF20rF1nRYcQ7dljX2C60MgQlVHRxXSwbiFQXPlbPflHrN1rQE17FUM81rQy93z6HZf6F28PZ7pTDALWmncLSCyQvO1UEUgs-J5YMeIYuyaV1JLE',
    tutor: {
      status: 'approved',
      gwa: 93.4,
      topics: ['Junior High Science', 'Araling Panlipunan', 'ICT & Slide Design'],
      lessons: ['Photosynthesis', 'Cell Division'],
      bio: "Just finished Grade 9 last school year so I know the current syllabus and quarterly exams inside out! Let's tackle science experiments and ICT projects easily.",
      reason: 'I remember what was hard in Grade 9 and want to make it easier for others.',
      specialtyLabel: 'ICT & Tech Mentor',
      specialtyIcon: 'terminal',
      schedule: afternoonSchedule([3, 4]), // Thursday and Friday
    },
  },
  // ----- Pending applications (shown on the Coordinator Portal) -----
  {
    key: 'mark',
    fullName: 'Mark Anthony Tan',
    email: 'demo.mark.tan@uspf.edu.ph',
    role: 'both',
    grade: 'Grade 11 SHS',
    strand: 'STEM Block Alpha',
    lrn: '100000000004',
    photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-BhAyBwxyClUM6A1VmIRRQ6ecHrFNJmwuqB5BniJWmsFSHblro72vCGq55N6XirEux5PdvLAL5KlBfnLpXkiaCLFfDlgbDYMIhNlSJxEuS9xwJKufiNbOIWGlW6WHZlGL5AUlF9XHQKvjdP_lhn0Bjj4YQMIoNJt7-mGYb7ZBedxFekrzmnmjGLVc9W4GxhEH8hTSbRKuZvq11YaNAsVLGAJw79gNL2-F0J3iOrg',
    tutor: {
      status: 'pending',
      appliedHoursAgo: 48,
      gwa: 94.5,
      topics: ['General Mathematics', 'Pre-Calculus', 'General Physics 1'],
      bio: null,
      subjectGrades: [
        { name: 'General Mathematics', grade: 96 },
        { name: 'Pre-Calculus', grade: 95 },
        { name: 'General Physics 1', grade: 93 },
      ],
      helpGrades: ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'],
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      availableTimes: ['3:00 - 4:00 PM', '4:00 - 5:00 PM'],
      preferredPlace: 'USPF Learning Commons',
      reason:
        'I want to help junior high school students build confidence in problem-solving and fulfill my community service hours. Many Grade 9 students find factoring polynomials intimidating, and I know how to break it down gently without rushing them.',
      teacherName: 'Mr. David Aranas, Mathematics Department Chair',
      averageVerified: true,
      recommendationReceived: true,
      teacherComment: 'Highly responsible, patient peer demeanor.',
    },
  },
  {
    key: 'chloe',
    fullName: 'Chloe Alcantara',
    email: 'demo.chloe.alcantara@uspf.edu.ph',
    role: 'tutor',
    grade: 'Grade 10',
    strand: 'St. Cecilia',
    lrn: '100000000005',
    photo: null,
    tutor: {
      status: 'pending',
      appliedHoursAgo: 30,
      gwa: 93.8,
      topics: ['English', 'World Literature'],
      bio: null,
      subjectGrades: [
        { name: 'English', grade: 95 },
        { name: 'World Literature', grade: 94 },
      ],
      helpGrades: ['Grade 7', 'Grade 8', 'Grade 9'],
      availableDays: ['Tuesday', 'Thursday'],
      availableTimes: ['3:00 - 4:00 PM'],
      preferredPlace: 'JHS Library',
      reason: 'Reading changed how I think. I want to share that with younger students.',
      teacherName: 'Mrs. Grace Lim, English Teacher',
      averageVerified: true,
      recommendationReceived: true,
      teacherComment: 'Explains stories clearly and listens well to classmates.',
    },
  },
  {
    key: 'joshua',
    fullName: 'Joshua Rivera',
    email: 'demo.joshua.rivera@uspf.edu.ph',
    role: 'tutor',
    grade: 'Grade 12 SHS',
    strand: 'ABM',
    lrn: '100000000006',
    photo: null,
    tutor: {
      status: 'pending',
      appliedHoursAgo: 20,
      gwa: 92.4,
      topics: ['Fundamentals of ABM', 'Economics'],
      bio: null,
      subjectGrades: [
        { name: 'Fundamentals of ABM', grade: 94 },
        { name: 'Economics', grade: 92 },
      ],
      helpGrades: ['Grade 11 SHS', 'Grade 12 SHS'],
      availableDays: ['Monday', 'Thursday'],
      availableTimes: ['4:00 - 5:00 PM'],
      preferredPlace: 'Main Atrium Kiosks',
      reason: 'I want to show that business subjects can be fun and practical.',
      teacherName: 'Ms. Carla Uy, ABM Teacher',
      averageVerified: true,
      recommendationReceived: false, // still waiting for this teacher
      teacherComment: null,
    },
  },
  // ----- Tutees -----
  {
    key: 'mika',
    fullName: 'Mika Santos',
    email: 'demo.mika.santos@uspf.edu.ph',
    role: 'tutee',
    grade: 'Grade 9',
    strand: 'St. Jude',
    lrn: '100000000007',
    photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjebiaLBYaeQnGcD4r-gRHJn_d9N9y2osZOqSz6YFD4MArb0g1GLFxcIGlFC50QYHjP0aDujTK7BA6M-jpZx523lzEdMdiSx_bQfwXL2n38nj0xCc5P8ldqf0xzHmul_1LpFsq3XPoh3Oxj_1p0fydKOFdeK1MQ11MgdCiIzOqItgV4VmI0_1fwRmc9SJBZWSmVM_rCH1aQk1l9WYNRPYxiiMnjzOMaBURhp_5anw',
  },
  {
    key: 'bea',
    fullName: 'Bea Ramos',
    email: 'demo.bea.ramos@uspf.edu.ph',
    role: 'tutee',
    grade: 'Grade 8',
    strand: 'St. Paul',
    lrn: '100000000008',
    photo: null,
  },
  // ----- Faculty coordinator -----
  {
    key: 'coordinator',
    fullName: 'Ms. Elena Fernandez',
    email: 'demo.coordinator@uspf.edu.ph',
    role: 'coordinator',
    grade: null,
    strand: null,
    lrn: null,
    photo: null,
  },
];

// ===== Date helpers =====

// Counts school days (Mon-Fri) forwards or backwards from today.
// schoolDay(1) = the next school day, schoolDay(-3) = three school days ago.
function schoolDay(offset) {
  const date = new Date(todayInManila() + 'T00:00:00Z');
  const step = offset > 0 ? 1 : -1;
  let counted = 0;
  while (counted < Math.abs(offset)) {
    date.setUTCDate(date.getUTCDate() + step);
    const weekday = date.getUTCDay();
    if (weekday !== 0 && weekday !== 6) counted++;
  }
  return date.toISOString().slice(0, 10);
}

// A timestamp from some hours ago, e.g. hoursAgo(2)
function hoursAgo(hours) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

// ===== Main =====

async function main() {
  console.log('Seeding PeerLink demo data...');

  // 1. Delete old demo accounts (if this script ran before)
  const demoEmails = people.map((person) => person.email);
  const { data: userList, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listError) throw listError;
  for (const user of userList.users) {
    if (demoEmails.includes(user.email)) {
      const { error } = await supabase.auth.admin.deleteUser(user.id);
      if (error) throw error;
    }
  }

  // 2. Create each person: login account + profile (+ tutor details)
  const ids = {}; // e.g. ids.carlo = 'c0a8012e-...'

  for (const person of people) {
    const { data, error } = await supabase.auth.admin.createUser({
      email: person.email,
      password: DEMO_PASSWORD,
      email_confirm: true, // demo accounts can log in without clicking an email link
    });
    if (error) throw error;
    ids[person.key] = data.user.id;

    const { error: profileError } = await supabase.from('profiles').insert({
      id: data.user.id,
      full_name: person.fullName,
      email: person.email,
      role: person.role,
      grade: person.grade,
      strand: person.strand,
      lrn: person.lrn,
      guardian_consent: person.role !== 'coordinator',
      photo_url: person.photo,
    });
    if (profileError) throw profileError;

    if (person.tutor) {
      const { error: tutorError } = await supabase.from('tutor_profiles').insert({
        id: data.user.id,
        status: person.tutor.status,
        gwa: person.tutor.gwa,
        topics: person.tutor.topics,
        lessons: person.tutor.lessons || [], // applicants don't have any yet
        bio: person.tutor.bio,
        // Only the 3 applicants have these. Everyone else gets an empty list or null.
        subject_grades: person.tutor.subjectGrades || [],
        help_grades: person.tutor.helpGrades || [],
        available_days: person.tutor.availableDays || [],
        available_times: person.tutor.availableTimes || [],
        preferred_place: person.tutor.preferredPlace || null,
        teacher_name: person.tutor.teacherName || null,
        teacher_comment: person.tutor.teacherComment || null,
        // Approved tutors already passed these checks
        average_verified: person.tutor.status === 'approved' || person.tutor.averageVerified,
        recommendation_received: person.tutor.status === 'approved' || person.tutor.recommendationReceived,
        application_reason: person.tutor.reason,
        specialty_label: person.tutor.specialtyLabel || null,
        specialty_icon: person.tutor.specialtyIcon || null,
        weekly_schedule: person.tutor.schedule || null,
        reviewed_at: person.tutor.status === 'approved' ? hoursAgo(24 * 20) : null,
        created_at: hoursAgo(person.tutor.appliedHoursAgo || 24 * 30),
      });
      if (tutorError) throw tutorError;
    }

    console.log('  created ' + person.role.padEnd(11) + ' ' + person.email);
  }

  // 3. Session requests
  const requests = [
    // Waiting for Carlo (the two cards on the Tutor Dashboard)
    {
      tutee_id: ids.mika,
      tutor_id: ids.carlo,
      subject: 'Grade 9 Mathematics',
      topic: 'Factoring Quadratic Trinomials',
      venue: 'USPF JHS LRC Table 4',
      session_date: schoolDay(1),
      time_slot: '3:00 - 4:00 PM',
      notes: 'I have a quiz on Friday and need help with negative sign rules when factoring polynomials with leading coefficients greater than 1.',
      is_priority: true,
      status: 'pending',
      created_at: hoursAgo(2),
    },
    {
      tutee_id: ids.bea,
      tutor_id: ids.carlo,
      subject: 'Integrated Science',
      topic: 'Cell Mitosis & Meiosis Stages',
      venue: 'USPF JHS Science Hub',
      session_date: schoolDay(4),
      time_slot: '4:00 - 5:00 PM',
      notes: 'Kuya Carlo, I keep mixing up anaphase in mitosis vs anaphase I in meiosis. Need diagrams and easy memory mnemonics before our departmental test.',
      status: 'pending',
      created_at: hoursAgo(5),
    },
    // An upcoming confirmed session
    {
      tutee_id: ids.mika,
      tutor_id: ids.carlo,
      subject: 'General Biology',
      topic: 'Parts of the Cell',
      venue: 'USPF JHS LRC Table 4',
      session_date: schoolDay(2),
      time_slot: '4:00 - 5:00 PM',
      status: 'accepted',
      created_at: hoursAgo(30),
    },
    // A declined request
    {
      tutee_id: ids.bea,
      tutor_id: ids.angelica,
      subject: 'Business Math',
      topic: 'Simple Interest',
      venue: 'USPF Main Atrium Study Kiosks',
      session_date: schoolDay(3),
      time_slot: '3:00 - 4:00 PM',
      status: 'declined',
      decline_note: 'Sorry, I have a club meeting that day. Please try Wednesday!',
      created_at: hoursAgo(26),
    },
    // Past sessions with ratings (these make up the stars on the tutor cards)
    {
      tutee_id: ids.mika,
      tutor_id: ids.carlo,
      subject: 'Grade 9 Mathematics',
      topic: 'Linear Equations',
      venue: 'USPF JHS LRC Table 4',
      session_date: schoolDay(-3),
      time_slot: '3:00 - 4:00 PM',
      status: 'accepted',
      rating: 5,
      feedback: 'Super clear explanations, thank you Kuya Carlo!',
      created_at: hoursAgo(24 * 7),
    },
    {
      tutee_id: ids.bea,
      tutor_id: ids.carlo,
      subject: 'Integrated Science',
      topic: 'The Periodic Table',
      venue: 'USPF JHS Science Hub',
      session_date: schoolDay(-6),
      time_slot: '4:00 - 5:00 PM',
      status: 'accepted',
      rating: 5,
      created_at: hoursAgo(24 * 10),
    },
    {
      tutee_id: ids.mika,
      tutor_id: ids.angelica,
      subject: 'English Grammar',
      topic: 'Writing a Book Report',
      venue: 'USPF Main Atrium Study Kiosks',
      session_date: schoolDay(-2),
      time_slot: '3:00 - 4:00 PM',
      status: 'accepted',
      rating: 5,
      feedback: 'My outline is so much better now.',
      created_at: hoursAgo(24 * 6),
    },
    {
      tutee_id: ids.bea,
      tutor_id: ids.joaquin,
      subject: 'Junior High Science',
      topic: 'Simple Machines',
      venue: 'Science Lab Lobby',
      session_date: schoolDay(-4),
      time_slot: '3:00 - 4:00 PM',
      status: 'accepted',
      rating: 4,
      created_at: hoursAgo(24 * 8),
    },
    {
      tutee_id: ids.mika,
      tutor_id: ids.joaquin,
      subject: 'ICT & Slide Design',
      topic: 'Making a Science Fair Slideshow',
      venue: 'Science Lab Lobby',
      session_date: schoolDay(-1),
      time_slot: '4:00 - 5:00 PM',
      status: 'accepted',
      rating: 5,
      created_at: hoursAgo(24 * 4),
    },
  ];
  // One at a time, so columns we left out (like is_priority) get their default value
  for (const request of requests) {
    const { error: requestError } = await supabase.from('session_requests').insert(request);
    if (requestError) throw requestError;
  }
  console.log('  created ' + requests.length + ' session requests');

  // 4. Mika saved Carlo to her favorites
  const { error: favoriteError } = await supabase.from('favorites').insert({ tutee_id: ids.mika, tutor_id: ids.carlo });
  if (favoriteError) throw favoriteError;

  console.log('\nDone! Log in with any demo email above and the password: ' + DEMO_PASSWORD);
}

main().catch((error) => {
  console.error('\nSeeding failed:', error.message || error);
  console.error('Did you run database/schema.sql in the Supabase SQL Editor first?');
  process.exitCode = 1; // tell the terminal the script failed
});
