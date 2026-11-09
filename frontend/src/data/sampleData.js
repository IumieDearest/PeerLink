// sampleData.js
// ---------------------------------------------------------------
// FAKE data copied from the Stitch prototype so the pages have
// something to show before the backend exists.
//
// BACKEND TODO: when the Express + Supabase API is ready, replace
// each of these lists with a fetch() call, for example:
//
//   const response = await fetch('http://localhost:5000/api/tutors');
//   const tutors = await response.json();
//
// Keep the same field names and the pages will keep working.
// ---------------------------------------------------------------

// Tutors shown on the Find Tutors page (GET /api/tutors)
export const tutors = [
  {
    id: 'carlo-reyes',
    name: 'Carlo Reyes',
    gradeInfo: 'Grade 11 STEM • Honor Track',
    rating: 4.9,
    reviewCount: 28,
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCppmjiL5yR8wqaWbxPkGjvo7bCHWrCIdyDOPpFmxYtSFLirZHUu8g2VcZsa3RV8qkvqygQC7WOO4Ft3St3G5x23XL5-_eW6C4oJXqsVxRlZdfk9qKBF9Gb44Bm5Seln-Re-BTcsrG5UlsxoLgmbflNFsEp4jK0KZLGRoHSwjuO98BfbZDeet9rLHpPL2cnH1hI0Y9fgpDftqLJGdIhpwuUuTAh20RHRds4_V9uVac',
    // The second (colored) badge on the card
    specialty: { icon: 'psychology', label: 'Top Math & Science Peer', colors: 'bg-primary-fixed text-primary' },
    bio: "Patient, step-by-step explanations. Let's make math formulas actually make sense without the stress! Always happy to review foundational algebra.",
    topics: ['General Mathematics', 'Biology', 'Chemistry'],
    openSlots: ['Today at 4:30 PM', 'Thu at 3:00 PM'],
  },
  {
    id: 'angelica-villanueva',
    name: 'Angelica Villanueva',
    gradeInfo: "Grade 12 ABM • Dean's List",
    rating: 5.0,
    reviewCount: 19,
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbSY6xRbEqC3z12SUrBi9xtT8G-1ZcMWOMOjm__k7ioaVntLC_w9AG8rGiHbhJ_JstzDOT3dIuDs_Sd5Y0yPQlxMJodwQWLFY_Mn3c1yxXpK9sutm3HvnB4FmjbgJ7NjwT8q3h5gKQwA82YtGtgznTL48PdlI1goJi0IwRNz2tuzi4k60mg4RNyOIKgnKDXICT0Gdu_yA471RHtpTluUKfpd-UISQvNlEZIjxAXIg',
    specialty: { icon: 'edit_note', label: 'Essay & Writing Specialist', colors: 'bg-tertiary-fixed text-tertiary-container' },
    bio: 'Essay structuring, book reports, and practical math calculations are my jam! We can brainstorm and outline drafts together until you feel fully prepared.',
    topics: ['Business Math', 'English Grammar', 'Filipino Panitikan'],
    openSlots: ['Wed at 3:30 PM', 'Fri at 2:00 PM'],
  },
  {
    id: 'joaquin-dela-cruz',
    name: 'Joaquin Dela Cruz',
    gradeInfo: 'Grade 10 JHS • St. Therese',
    rating: 4.8,
    reviewCount: 15,
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDj7-1x5jTpGJ3E7KOFE9wlTLa7sZXjRxXN0l5YUoKg95aZzj3Clxt-pixlTakQYEYOD9x7LAH11U1BT3nqeOxThlOFIIfDGfrQVvl0HazZtrbs-A0xOUpqBCMFF20rF1nRYcQ7dljX2C60MgQlVHRxXSwbiFQXPlbPflHrN1rQE17FUM81rQy93z6HZf6F28PZ7pTDALWmncLSCyQvO1UEUgs-J5YMeIYuyaV1JLE',
    specialty: { icon: 'terminal', label: 'ICT & Tech Mentor', colors: 'bg-surface-container-high text-primary' },
    bio: "Just finished Grade 9 last school year so I know the current syllabus and quarterly exams inside out! Let's tackle science experiments and ICT projects easily.",
    topics: ['Junior High Science', 'Araling Panlipunan', 'ICT & Slide Design'],
    openSlots: ['Thu at 1:00 PM (Lunch)', 'Fri at 4:00 PM'],
  },
];

// Grade filter buttons on the Find Tutors page
export const gradeFilters = ['All Grades', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 SHS', 'Grade 12 SHS'];

// Session requests waiting for the tutor on the Tutor Dashboard
// (GET /api/tutors/:id/requests?status=pending)
export const incomingRequests = [
  {
    id: 'request-1',
    studentName: 'Mika Santos',
    firstName: 'Mika',
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjebiaLBYaeQnGcD4r-gRHJn_d9N9y2osZOqSz6YFD4MArb0g1GLFxcIGlFC50QYHjP0aDujTK7BA6M-jpZx523lzEdMdiSx_bQfwXL2n38nj0xCc5P8ldqf0xzHmul_1LpFsq3XPoh3Oxj_1p0fydKOFdeK1MQ11MgdCiIzOqItgV4VmI0_1fwRmc9SJBZWSmVM_rCH1aQk1l9WYNRPYxiiMnjzOMaBURhp_5anw',
    // Colored tag at the top-left of the card
    tag: { icon: 'bolt', label: 'Upcoming Exam / Priority', colors: 'bg-error-container text-on-error-container font-bold' },
    gradeLabel: 'Grade 9 • JHS',
    receivedAgo: '2h ago',
    school: 'USPF Junior High School • Section St. Jude',
    subject: 'Grade 9 Mathematics',
    topic: 'Factoring Quadratic Trinomials',
    dateLabel: 'Tomorrow, Nov 10, 2026',
    timeLabel: '3:30 PM - 4:30 PM (1 Hour)',
    venue: 'USPF JHS LRC Table 4',
    venueDetail: 'Main Academic Wing, 2nd Flr',
    note: 'I have a quiz on Friday and need help with negative sign rules when factoring polynomials with leading coefficients greater than 1.',
    rescheduleDayLabel: 'Tomorrow',
    rescheduleOptions: ['4:30 PM - 5:30 PM', '5:00 PM - 6:00 PM', 'Thu 3:30 PM'],
  },
  {
    id: 'request-2',
    studentName: 'Joaquin Dela Cruz',
    firstName: 'Joaquin',
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfD1RIgdGcTILYXOL9jg1aCcJrQyEezNfDsUD5kXVNDl3r24gLxA_4P4i8GK1sg6uIadyqYAZrUFsL1Tm_bNpwvbDNsQLoPUYUgU9Ko7Xz6gPtn_726AZ9-Bquwb2z2216-0ZLf6f76UgW1AbophelNijxjZ01AP9ejueMtyeEeS7Z_yUYECzdotVksDkiDeoo53BBTj-7N1xwkQgRf-8UQyi20gB5clB_d_DVdhc',
    tag: { icon: 'science', label: 'Science Foundation', colors: 'bg-secondary-fixed text-on-secondary-fixed font-semibold' },
    gradeLabel: 'Grade 8 • JHS',
    receivedAgo: '5h ago',
    school: 'USPF Junior High School • Section St. Paul',
    subject: 'Integrated Science',
    topic: 'Cell Mitosis & Meiosis Stages',
    dateLabel: 'Friday, Nov 13, 2026',
    timeLabel: '4:00 PM - 5:00 PM (1 Hour)',
    venue: 'USPF JHS Science Hub',
    venueDetail: 'Physics/Bio Study Room A',
    note: 'Kuya Carlo, I keep mixing up anaphase in mitosis vs anaphase I in meiosis. Need diagrams and easy memory mnemonics before our departmental test.',
    rescheduleDayLabel: 'Friday',
    rescheduleOptions: ['3:00 PM - 4:00 PM', '5:00 PM - 6:00 PM', 'Mon 4:00 PM'],
  },
];

// The tutor's weekly availability grid (GET/PUT /api/tutors/:id/availability)
// Each row is one hour. Each cell is one weekday (Mon to Fri).
//   available: true  -> green "Available (LRC)" box
//   available: false -> grey box showing `label` (a class or other commitment)
export const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

function busy(label) {
  return { available: false, label: label };
}
function free() {
  return { available: true, label: 'Busy / Reserved' }; // label used if it gets switched off
}

export const weeklySchedule = [
  { time: '12:00 - 1:00 PM', cells: [busy('Lunch / Break'), busy('Lunch / Break'), busy('Lunch / Break'), busy('Lunch / Break'), busy('Lunch / Break')] },
  { time: '1:00 - 2:00 PM', cells: [busy('STEM Physics'), busy('STEM Calculus'), busy('STEM Physics'), busy('STEM Calculus'), busy('Homeroom / PE')] },
  { time: '2:00 - 3:00 PM', cells: [busy('Chemistry Lab'), busy('Oral Comm'), busy('Chemistry Lab'), busy('Oral Comm'), busy('Club Meeting')] },
  { time: '3:00 - 4:00 PM', cells: [free(), free(), free(), free(), busy('Dismissal Study')] },
  { time: '4:00 - 5:00 PM', cells: [free(), free(), free(), free(), free()] },
  { time: '5:00 - 6:00 PM', cells: [free(), busy('Campus Commute'), free(), busy('Campus Commute'), busy('Weekend Close')] },
];
