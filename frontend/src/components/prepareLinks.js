// prepareLinks - a normal function (not a component) that gets a list of nav links ready to show.
// Navbar.jsx and BottomNav.jsx both use it, so they always follow the same rules.
//
// Inputs:
//   links   = a list of links, e.g. [{ label: 'Find Tutors', to: '/find-tutors' }, ...]
//   userKey = which user from sampleUsers is logged in: 'tutee', 'tutor' or 'coordinator'
//
// It gives back a new list. The original list is not changed.
import { sampleUsers, tutorApplications } from '../data/sampleData.js';

export default function prepareLinks(links, userKey) {
  const user = sampleUsers[userKey];

  // The first application that still needs a review.
  // If they are all done, use the first one in the list, so the link still works.
  // BACKEND TODO: use the first one from GET /api/coordinator/applications?status=pending
  const nextApplication =
    tutorApplications.find((application) => application.status === 'pending') || tutorApplications[0];

  // 1. Hide "Become a Tutor" from approved tutors, because they don't need to apply again
  const visibleLinks = links.filter((link) => link.to !== '/become-a-tutor' || user.tutorStatus !== 'approved');

  // 2. Some links need extra information at the end. "{ ...link, to: ... }" copies the link
  //    and only changes its `to`.
  return visibleLinks.map((link) => {
    if (link.to === '/coordinator/applications/') {
      return { ...link, to: link.to + nextApplication.id }; // which application to open
    }
    if (link.to === '/profile') {
      // Whose profile to open.
      // BACKEND TODO: remove this after login works. GET /api/users/me already knows who it is.
      return { ...link, to: '/profile?user=' + userKey };
    }
    return link; // all the other links stay the same
  });
}
