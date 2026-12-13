// constants.js
// ---------------------------------------------------------------
// Lists of choices that the pages show in menus, checkboxes and buttons
// (grades, weekdays, hours, subjects, places, feedback tags).
//
// IMPORTANT: some of these lists are checked again by the server.
// If you change one, change the same list in backend/src/helpers.js:
//
//   here                    backend/src/helpers.js
//   gradeLevels         ->  GRADES
//   weekDays            ->  WEEK_DAYS
//   timeChoices         ->  TIME_ROWS
//   feedbackTags        ->  FEEDBACK_TAGS
//
// (subjectChoices and placeChoices are only suggestions, so the server accepts any text.)
// ---------------------------------------------------------------

// The grade levels a student can be in
export const gradeLevels = ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 SHS', 'Grade 12 SHS'];

// Choices in the grade menu on the Find Tutors page.
// The first one, 'All Grades', is not a real grade. Menus that need real grades use slice(1).
export const gradeFilters = ['All Grades', ...gradeLevels];

// The days tutors can be free (Monday to Friday)
export const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// The one-hour times in the availability grid, from 12:00 PM to 6:00 PM
export const timeChoices = ['12:00 - 1:00 PM', '1:00 - 2:00 PM', '2:00 - 3:00 PM', '3:00 - 4:00 PM', '4:00 - 5:00 PM', '5:00 - 6:00 PM'];

// Subjects a tutor can choose on the tutor application form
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

// Supervised places where sessions can be held
export const placeChoices = ['JHS Library', 'Learning Resource Center (LRC)', 'Science Lab Lobby', 'Main Atrium Kiosks'];

// Quick tags on the Rate a Session page
export const feedbackTags = ['Patient', 'Clear explanations', 'On time', 'Helpful examples'];

// Topic buttons under the search bar on Find Tutors ("Popular this week").
// BACKEND TODO: these are fixed for now. A new endpoint could return the most requested topics of the week.
export const popularTopics = ['Quadratic Equations', 'Photosynthesis', 'Essay Writing', 'Cell Division'];