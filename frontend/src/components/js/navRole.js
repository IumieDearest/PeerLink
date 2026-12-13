// navRole - a normal function (not a component) that picks which Navbar/BottomNav to show.
// Pages that are open to every role (Safety, Guidelines, 403) use it.
//
//   coordinator -> 'coordinator'
//   tutor       -> 'tutor'
//   tutee/both  -> 'tutee'
// Returns null when nobody is logged in.
export default function navRole(user) {
  if (!user) return null;
  if (user.role === 'coordinator') return 'coordinator';
  if (user.role === 'tutor') return 'tutor';
  return 'tutee';
}

// The page each role lands on after logging in (the same as the logo link in Navbar.jsx)
export const roleHomePages = {
  tutee: '/find-tutors',
  tutor: '/tutor-dashboard',
  coordinator: '/coordinator',
};