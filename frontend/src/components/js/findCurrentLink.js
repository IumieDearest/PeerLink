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

// Some pages have no link of their own because they are opened from another page.
// On those pages, we keep the other page's link highlighted.
//   pageStart = how the page's URL starts
//   linkStart = how the link to highlight starts
const parentLinks = [
  { pageStart: '/tutors/', linkStart: '/find-tutors' }, // a tutor's profile
  { pageStart: '/sessions/', linkStart: '/my-sessions' }, // rating a session
  { pageStart: '/become-a-tutor/', linkStart: '/become-a-tutor' }, // the application form
  { pageStart: '/coordinator/applications/', linkStart: '/coordinator/applications' }, // reviewing one application
];

export default function findCurrentLink(links, location) {
  // 1. Best match: the same page AND the same #section
  const exactMatch = links.find((link) => link.to === location.pathname + location.hash);
  if (exactMatch) return exactMatch;

  // 2. Pages that are opened from another page (see the list above)
  const parent = parentLinks.find((item) => location.pathname.startsWith(item.pageStart));
  if (parent) return links.find((link) => link.to.startsWith(parent.linkStart));

  // 3. Otherwise: the same page. We ignore anything after # or ?
  //    (for example, the Profile link is '/profile?user=tutee')
  return links.find((link) => link.to.split(/[#?]/)[0] === location.pathname);
}