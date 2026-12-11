// prepareLinks - a normal function (not a component) that gets a list of nav links ready to show.
// Navbar.jsx and BottomNav.jsx both use it, so they always follow the same rules.
//
// It gives back a new list. The original list is not changed.
export default function prepareLinks(links, user) {
  return links.filter((link) => link.to !== '/become-a-tutor' || user.tutorStatus !== 'approved');
}
