// findCurrentLink - a normal function (not a component) that decides which ONE link to highlight.
// Navbar.jsx and BottomNav.jsx both use it, so they always agree with each other.
//
// Inputs:
//   links    = a list of links, e.g. [{ label: 'Find Tutors', to: '/find-tutors' }, ...]
//   location = the current URL from useLocation(),
//              e.g. { pathname: '/tutor-dashboard', hash: '#availability-section' }
//
// It gives back the link to highlight, or undefined if no link matches.
//
// Why not only compare the page name? Some links open different sections of the
// SAME page. If we only checked the page name, all of them would be highlighted.
export default function findCurrentLink(links, location) {
  // 1. Best match: the same page AND the same #section
  const exactMatch = links.find((link) => link.to === location.pathname + location.hash);
  if (exactMatch) return exactMatch;

  // 2. Tutor profiles (like /tutors/carlo-reyes) are opened from Find Tutors,
  //    so keep "Find Tutors" highlighted there
  if (location.pathname.startsWith('/tutors/')) {
    return links.find((link) => link.to === '/find-tutors');
  }

  // 3. Otherwise: the same page, whatever the #section is
  return links.find((link) => link.to === location.pathname);
}
