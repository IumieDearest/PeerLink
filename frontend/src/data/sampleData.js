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
//
// For now, this file is our PRETEND DATABASE. When a page changes something
// (for example, it cancels a session), it changes the item in this file, so
// the other pages can see the change too. Refreshing the browser resets it all.
// ---------------------------------------------------------------

// Changes one item in a list below.
// Example: updateItem(mySessions, 'my-session-4', { status: 'canceled' })
// BACKEND TODO: a real app would save the change with fetch() instead.
export function updateItem(list, id, changes) {
  const item = list.find((listItem) => listItem.id === id);
  Object.assign(item, changes); // copies the new values into the item
}

// The logged-in user. There is one fake user for each role.
//   role        = 'tutee', 'tutor', 'both' or 'coordinator'
//   tutorStatus = 'none' (did not apply), 'pending', 'waiting', 'approved' or 'declined'
// Carlo's role is 'both', so the Profile page lets Carlo switch between Tutee and Tutor mode.
// BACKEND TODO: this will come from the logged-in user later (GET /api/users/me).
export const sampleUsers = {
  tutee: {
    fullName: 'Mika Santos',
    initials: 'MS',
    role: 'tutee',
    tutorStatus: 'none',
    grade: 'Grade 9',
    strand: 'St. Jude',
    email: 'demo.mika.santos@uspf.edu.ph',
  },
  tutor: {
    fullName: 'Carlo Reyes',
    initials: 'CR',
    role: 'both',
    tutorStatus: 'approved',
    grade: 'Grade 11 SHS',
    strand: 'STEM',
    email: 'demo.carlo.reyes@uspf.edu.ph',
  },
  // Coordinators are teachers, so they have no grade or section
  coordinator: {
    fullName: 'Ms. Elena Fernandez',
    initials: 'EF',
    role: 'coordinator',
    tutorStatus: 'none',
    grade: null,
    strand: null,
    email: 'demo.coordinator@uspf.edu.ph',
  },
};

// Topic buttons under the search bar ("Popular this week").
// Each one is also in at least one tutor's `lessons` list below, so it always finds someone.
// BACKEND TODO: find the most requested topics of the week (needs a new endpoint).
export const popularTopics = ['Quadratic Equations', 'Photosynthesis', 'Essay Writing', 'Cell Division'];

// Tutors shown on the Find Tutors page (GET /api/tutors).
// They are listed with the soonest free time first ("Available soonest").
//   topics  = the broad subjects shown on the card
//   lessons = smaller lessons the search bar can also find (not shown on the card)
// BACKEND TODO: GET /api/tutors sends the same fields (also `lessons`), and its search
// looks in the lessons too. Use it instead of this list.
export const tutors = [
  {
    id: 'carlo-reyes',
    name: 'Carlo Reyes',
    gradeInfo: 'Grade 11 STEM • Honor Track',
    rating: 4.9,
    reviewCount: 28,
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCppmjiL5yR8wqaWbxPkGjvo7bCHWrCIdyDOPpFmxYtSFLirZHUu8g2VcZsa3RV8qkvqygQC7WOO4Ft3St3G5x23XL5-_eW6C4oJXqsVxRlZdfk9qKBF9Gb44Bm5Seln-Re-BTcsrG5UlsxoLgmbflNFsEp4jK0KZLGRoHSwjuO98BfbZDeet9rLHpPL2cnH1hI0Y9fgpDftqLJGdIhpwuUuTAh20RHRds4_V9uVac',
    // The tutor's specialty badge (not shown on the simplified cards, but the API sends it too)
    specialty: { icon: 'psychology', label: 'Top Math & Science Peer', colors: 'bg-primary-fixed text-primary' },
    bio: "Patient, step-by-step explanations. Let's make math formulas actually make sense without the stress! Always happy to review foundational algebra.",
    topics: ['General Mathematics', 'Biology', 'Chemistry'],
    lessons: ['Quadratic Equations', 'Photosynthesis', 'Cell Division'],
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
    lessons: ['Essay Writing', 'Book Reports'],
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
    lessons: ['Photosynthesis', 'Cell Division'],
    openSlots: ['Thu at 1:00 PM (Lunch)', 'Fri at 4:00 PM'],
  },
];

// The tutee's own sessions and requests, for the My Sessions page.
// Find Tutors also uses this list to show the next session.
// They are sorted by date, with the oldest first (the API does the same).
//   status = 'pending'     (waiting for the tutor)
//            'rescheduled' (the tutor suggested `proposedTime`, waiting for the tutee)
//            'accepted', 'declined' or 'canceled'
//   isPast = true if the date is over
//   rating = the stars the tutee gave (null = not rated yet)
// BACKEND TODO: get these from GET /api/session-requests/mine (it sends the same fields).
// The API does not have `whatToBring` yet, so it would need a new database column.
export const mySessions = [
  {
    id: 'my-session-1',
    status: 'accepted',
    isPast: true,
    tutorName: 'Joaquin Dela Cruz',
    tutorInitials: 'JC',
    tutorPhoto: tutors[2].photo,
    subject: 'Junior High Science',
    topic: 'Photosynthesis',
    dateLabel: 'Monday, Oct 26, 2026',
    timeLabel: '3:00 PM - 4:00 PM',
    venue: 'Science Lab Lobby',
    proposedTime: null,
    rating: 5,
  },
  {
    id: 'my-session-2',
    status: 'canceled',
    isPast: true,
    tutorName: 'Angelica Villanueva',
    tutorInitials: 'AV',
    tutorPhoto: tutors[1].photo,
    subject: 'English Grammar',
    topic: 'Book Reports',
    dateLabel: 'Wednesday, Oct 28, 2026',
    timeLabel: '3:30 PM - 4:30 PM',
    venue: 'Main Atrium Kiosk B',
    proposedTime: null,
    rating: null,
  },
  {
    id: 'my-session-3',
    status: 'accepted',
    isPast: true,
    tutorName: 'Carlo Reyes',
    tutorInitials: 'CR',
    tutorPhoto: tutors[0].photo,
    subject: 'Grade 9 Mathematics',
    topic: 'Linear Equations',
    dateLabel: 'Wednesday, Nov 4, 2026',
    timeLabel: '3:00 PM - 4:00 PM',
    venue: 'USPF JHS LRC Table 4',
    proposedTime: null,
    rating: null,
  },
  {
    id: 'my-session-4',
    status: 'accepted',
    isPast: false,
    tutorName: 'Carlo Reyes',
    tutorInitials: 'CR',
    tutorPhoto: tutors[0].photo,
    subject: 'General Mathematics',
    topic: 'Factoring Polynomials',
    dateLabel: 'Today',
    timeLabel: '4:30 PM - 5:30 PM',
    venue: 'JHS Library, Table 4',
    whatToBring: 'Module 3 worksheets',
    proposedTime: null,
    rating: null,
  },
  // The same request Carlo sees on the Tutor Dashboard
  {
    id: 'my-session-5',
    status: 'pending',
    isPast: false,
    tutorName: 'Carlo Reyes',
    tutorInitials: 'CR',
    tutorPhoto: tutors[0].photo,
    subject: 'Grade 9 Mathematics',
    topic: 'Factoring Quadratic Trinomials',
    dateLabel: 'Tomorrow, Nov 10, 2026',
    timeLabel: '3:30 PM - 4:30 PM',
    venue: 'USPF JHS LRC Table 4',
    proposedTime: null,
    rating: null,
  },
  {
    id: 'my-session-6',
    status: 'rescheduled',
    isPast: false,
    tutorName: 'Joaquin Dela Cruz',
    tutorInitials: 'JC',
    tutorPhoto: tutors[2].photo,
    subject: 'Junior High Science',
    topic: 'Cell Division',
    dateLabel: 'Thursday, Nov 12, 2026',
    timeLabel: '1:00 PM - 2:00 PM',
    venue: 'Science Lab Lobby',
    proposedTime: '4:00 PM - 5:00 PM',
    rating: null,
  },
  {
    id: 'my-session-7',
    status: 'accepted',
    isPast: false,
    tutorName: 'Angelica Villanueva',
    tutorInitials: 'AV',
    tutorPhoto: tutors[1].photo,
    subject: 'English Grammar',
    topic: 'Essay Writing',
    dateLabel: 'Friday, Nov 13, 2026',
    timeLabel: '2:00 PM - 3:00 PM',
    venue: 'Main Atrium Kiosk B',
    proposedTime: null,
    rating: null,
  },
];

// Quick tags on the Rate a Session page
export const feedbackTags = ['Patient', 'Clear explanations', 'On time', 'Helpful examples'];

// Choices in the grade menu on the Find Tutors page
export const gradeFilters = ['All Grades', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 SHS', 'Grade 12 SHS'];

// Session requests waiting for the tutor on the Tutor Dashboard
// (GET /api/tutors/:id/requests?status=pending)
//   urgent: true -> the card shows a red "Quiz this week" tag
// Some fields are not shown on the simplified cards (tag, receivedAgo, school and venueDetail),
// but we keep them because the API sends them too.
// BACKEND TODO: the API sends `urgent` too. It comes from the `is_priority` column, so the
// request form needs to send `isPriority: true` when the student has a quiz this week.
export const incomingRequests = [
  {
    id: 'request-1',
    studentName: 'Mika Santos',
    firstName: 'Mika',
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjebiaLBYaeQnGcD4r-gRHJn_d9N9y2osZOqSz6YFD4MArb0g1GLFxcIGlFC50QYHjP0aDujTK7BA6M-jpZx523lzEdMdiSx_bQfwXL2n38nj0xCc5P8ldqf0xzHmul_1LpFsq3XPoh3Oxj_1p0fydKOFdeK1MQ11MgdCiIzOqItgV4VmI0_1fwRmc9SJBZWSmVM_rCH1aQk1l9WYNRPYxiiMnjzOMaBURhp_5anw',
    urgent: true,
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
    urgent: false,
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

// Sessions the tutor already accepted, for the "Coming up" card on the Tutor Dashboard.
// They are listed with the soonest first, and the card only shows the first 2.
// BACKEND TODO: get these from GET /api/tutors/:id/requests?status=accepted&upcoming=true
// (the soonest session is first, and sessions before today are left out). Load them again
// after the tutor accepts a request or presses Undo, so "Coming up" stays correct.
export const upcomingSessions = [
  {
    id: 'session-1',
    studentName: 'Bea Ramos',
    subject: 'General Biology',
    topic: 'Parts of the Cell',
    dateLabel: 'Today',
    timeLabel: '3:30 PM',
    venue: 'USPF JHS LRC Table 4',
  },
  // This is the same session Mika sees on Find Tutors and My Sessions (`my-session-4` above)
  {
    id: 'session-2',
    studentName: 'Mika Santos',
    subject: 'General Mathematics',
    topic: 'Factoring Polynomials',
    dateLabel: 'Today',
    timeLabel: '4:30 PM',
    venue: 'JHS Library, Table 4',
  },
  {
    id: 'session-3',
    studentName: 'Bea Ramos',
    subject: 'Integrated Science',
    topic: 'Simple Machines',
    dateLabel: 'Wednesday, Nov 11',
    timeLabel: '4:00 PM',
    venue: 'USPF JHS Science Hub',
  },
];

// The tutor's numbers, for the "Service hours" and rating cards on the Tutor Dashboard.
// BACKEND TODO: get these from GET /api/tutors/:id/stats (it sends the same fields)
export const tutorStats = {
  hoursDone: 34.5,
  hoursNeeded: 30,
  rating: 4.9,
  tuteeCount: 19,
};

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

// Choices on the tutor application form
export const subjectChoices = [
  'General Mathematics',
  'Pre-Calculus',
  'Biology',
  'Chemistry',
  'General Physics 1',
  'English',
  'Filipino',
  'Araling Panlipunan',
  'ICT',
];
export const placeChoices = ['JHS Library', 'Learning Resource Center (LRC)', 'Science Lab Lobby', 'Main Atrium Kiosks'];
// The same hours as the availability grid above, e.g. '3:00 - 4:00 PM'
export const timeChoices = weeklySchedule.map((row) => row.time);

// Tutor applications, for the coordinator's pages. The oldest one is first.
//   status = 'pending' (needs a review), 'approved', 'waiting' (for the applicant's answer) or 'declined'
// BACKEND TODO: get these from GET /api/coordinator/applications?status=pending
// (it sends the same fields)
export const tutorApplications = [
  {
    id: 'application-1',
    name: 'Mark Anthony Tan',
    initials: 'MT',
    gradeLabel: 'Grade 11 • SHS',
    strand: 'STEM Block Alpha',
    daysAgo: 2,
    status: 'pending',
    // The 3 things on the checklist
    gwa: 94.5,
    averageVerified: true,
    recommendationReceived: true,
    parentConsent: true,
    // What the applicant wants to teach, and when
    subjects: [
      { name: 'General Mathematics', grade: 96 },
      { name: 'Pre-Calculus', grade: 95 },
      { name: 'General Physics 1', grade: 93 },
    ],
    helpGrades: ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'],
    availableTimes: ['Mon 3:30 - 5:00 PM', 'Wed 3:30 - 5:00 PM', 'Fri 3:30 - 5:00 PM'],
    preferredPlace: 'USPF Learning Commons',
    reason:
      'I want to help junior high school students build confidence in problem-solving and fulfill my community service hours. Many Grade 9 students find factoring polynomials intimidating, and I know how to break it down gently without rushing them.',
    teacherName: 'Mr. David Aranas, Mathematics Department Chair',
    teacherComment: 'Highly responsible, patient peer demeanor.',
    reviewNote: null, // the coordinator's message to the applicant
  },
  {
    id: 'application-2',
    name: 'Chloe Alcantara',
    initials: 'CA',
    gradeLabel: 'Grade 10 • JHS',
    strand: 'St. Cecilia',
    daysAgo: 1,
    status: 'pending',
    gwa: 93.8,
    averageVerified: true,
    recommendationReceived: true,
    parentConsent: true,
    subjects: [
      { name: 'English', grade: 95 },
      { name: 'World Literature', grade: 94 },
    ],
    helpGrades: ['Grade 7', 'Grade 8', 'Grade 9'],
    availableTimes: ['Tue 3:00 - 4:00 PM', 'Thu 3:00 - 4:00 PM'],
    preferredPlace: 'JHS Library',
    reason: 'Reading changed how I think. I want to share that with younger students.',
    teacherName: 'Mrs. Grace Lim, English Teacher',
    teacherComment: 'Explains stories clearly and listens well to classmates.',
    reviewNote: null,
  },
  {
    id: 'application-3',
    name: 'Joshua Rivera',
    initials: 'JR',
    gradeLabel: 'Grade 12 • SHS',
    strand: 'ABM',
    daysAgo: 1,
    status: 'pending',
    gwa: 92.4,
    averageVerified: true,
    recommendationReceived: false,
    parentConsent: true,
    subjects: [
      { name: 'Fundamentals of ABM', grade: 94 },
      { name: 'Economics', grade: 92 },
    ],
    helpGrades: ['Grade 11 SHS', 'Grade 12 SHS'],
    availableTimes: ['Mon 4:00 - 5:00 PM', 'Thu 4:00 - 5:00 PM'],
    preferredPlace: 'Main Atrium Kiosks',
    reason: 'I want to show that business subjects can be fun and practical.',
    teacherName: 'Ms. Carla Uy, ABM Teacher',
    teacherComment: null, // the teacher has not answered yet
    reviewNote: null,
  },
];

// Recent sessions, for the coordinator's Overview page. The newest date is first.
//   displayStatus = 'scheduled', 'completed', 'cancelled', 'pending' or 'declined'
// BACKEND TODO: get these from GET /api/coordinator/sessions (it sends the same fields)
export const recentSessions = [
  { id: 'log-1', dateLabel: 'Tuesday, Nov 10, 2026', tuteeName: 'Kurt Oporto', tutorName: 'Danielle Ramos', subject: 'Physics', displayStatus: 'scheduled' },
  { id: 'log-2', dateLabel: 'Friday, Nov 6, 2026', tuteeName: 'Mika Santos', tutorName: 'Carlo Reyes', subject: 'Math 9', displayStatus: 'completed' },
  { id: 'log-3', dateLabel: 'Friday, Nov 6, 2026', tuteeName: 'Bea Lim', tutorName: 'Sophia Mendoza', subject: 'Science 8', displayStatus: 'completed' },
  { id: 'log-4', dateLabel: 'Thursday, Nov 5, 2026', tuteeName: 'Ethan Navarro', tutorName: 'Paolo Gomez', subject: 'ICT 7', displayStatus: 'cancelled' },
  { id: 'log-5', dateLabel: 'Wednesday, Nov 4, 2026', tuteeName: 'Mika Santos', tutorName: 'Carlo Reyes', subject: 'Math 9', displayStatus: 'completed' },
  { id: 'log-6', dateLabel: 'Monday, Oct 26, 2026', tuteeName: 'Mika Santos', tutorName: 'Joaquin Dela Cruz', subject: 'Science 9', displayStatus: 'completed' },
];

// How many of all the requests are for each subject, for the bars on the Overview page
// BACKEND TODO: get this from `subjectDemand` in GET /api/coordinator/stats
export const subjectDemand = [
  { subject: 'Mathematics', percent: 42 },
  { subject: 'Science', percent: 28 },
  { subject: 'English', percent: 15 },
  { subject: 'Filipino', percent: 9 },
  { subject: 'ICT', percent: 6 },
];

// The numbers in the 4 cards at the top of the Overview page
// BACKEND TODO: get these from GET /api/coordinator/stats (it sends the same fields)
export const programStats = {
  activeTutors: 48,
  shsTutors: 28,
  jhsTutors: 20,
  sessionsThisQuarter: 312,
  sessionChange: 28, // percent more (+) or fewer (-) sessions than last month
  averageRating: 4.88,
  reviewCount: 294,
  topSubject: 'G9–G10 Math',
  topSubjectPercent: 42, // percent of all bookings
};
