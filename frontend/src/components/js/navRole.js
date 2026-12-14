// navRole - a normal function (not a component) that picks which Navbar/BottomNav to show.
// Pages that are open to every role (Safety, Guidelines, 403) use it.
//
//   coordinator                          -> 'coordinator'
//   tutor whose application is approved  -> 'tutor'
//   everyone else (tutee, both, or a tutor who is not approved yet) -> 'tutee'
// Returns null when nobody is logged in.
//
// Why the approval check? Someone can choose "Tutor" when they sign up, so their role is 'tutor'
// right away. But the tutor pages open only AFTER a coordinator approves their application
// (see ProtectedRoute.jsx). Until then they get the tutee bar and home page, so none of their
// links lead to the "Access restricted" page. Find Tutors and Become a Tutor stay reachable.
export default function navRole(user) {
  if (!user) return null;
  if (user.role === 'coordinator') return 'coordinator';
  if (user.role === 'tutor' && user.tutorStatus === 'approved') return 'tutor';
  return 'tutee';
}

// The page each role lands on after logging in (the same as the logo link in Navbar.jsx)
export const roleHomePages = {
  tutee: '/find-tutors',
  tutor: '/tutor-dashboard',
  coordinator: '/coordinator',
};