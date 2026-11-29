// Navbar - the bar at the top of every logged-in page.
//
// Props:
//   role = 'tutee', 'tutor' or 'coordinator'
//
// The role decides three things: where the logo goes, which links are in the
// middle, and which user is shown on the right.
// Example: <Navbar role="tutee" />
import { Link, useLocation } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';
import { sampleUsers } from '../data/sampleData.js';
import findCurrentLink from './findCurrentLink.js';

// The page that opens when you click the PeerLink logo
const homePages = {
  tutee: '/find-tutors',
  tutor: '/tutor-dashboard',
  coordinator: '/coordinator',
};

// The links in the middle of the bar.
// Links with a # open a page and scroll to one section of it.
// For example, '/coordinator#session-log' scrolls to the element with id="session-log"
// (ScrollToTop.jsx does the scrolling).
const roleLinks = {
  tutee: [
    { label: 'Find Tutors', to: '/find-tutors' },
    // TODO: there is no My Sessions page yet, so this opens the next session on Find Tutors
    { label: 'My Sessions', to: '/find-tutors#my-sessions' },
    { label: 'Become a Tutor', to: '/become-a-tutor' },
  ],
  tutor: [
    { label: 'Requests', to: '/tutor-dashboard' },
    // TODO: there is no My Schedule page yet, so this opens the availability grid on the dashboard
    { label: 'My Schedule', to: '/tutor-dashboard#availability-section' },
    // TODO: there is no Service Hours page yet, so this opens the hours card on the dashboard
    { label: 'Service Hours', to: '/tutor-dashboard#service-hours' },
  ],
  coordinator: [
    { label: 'Tutor Approvals', to: '/coordinator' },
    // TODO: there is no Session Log page yet, so this opens the sessions table on the Coordinator page
    { label: 'Session Log', to: '/coordinator#session-log' },
  ],
};

export default function Navbar({ role }) {
  // The current URL, so we know which link to highlight
  const location = useLocation();

  // Pick the links and the user for this role
  const links = roleLinks[role];
  const currentLink = findCurrentLink(links, location);
  // BACKEND TODO: use the real logged-in user from GET /api/auth/me instead of sampleUsers
  const user = sampleUsers[role];

  // Look of one link: light blue box with bold navy text if it is the current one
  function linkClass(link) {
    const sharedClasses = 'min-h-[44px] flex items-center px-space-md rounded-lg font-label-lg text-label-lg whitespace-nowrap transition-colors';
    if (link === currentLink) return sharedClasses + ' bg-surface-container text-primary font-bold';
    return sharedClasses + ' text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface';
  }

  return (
    // "sticky top-0" keeps the bar at the top of the screen while the page scrolls
    <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
      <div className="h-16 max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter flex items-center justify-between gap-space-sm">
        {/* Left: logo. The image has an empty alt because the word "PeerLink" is right beside it. */}
        <Link className="min-h-[44px] shrink-0 flex items-center gap-space-sm" to={homePages[role]}>
          <img alt="" className="h-8 w-auto object-contain" src={logoIcon} />
          <span className="font-title-md text-title-md text-primary font-bold">PeerLink</span>
        </Link>

        {/* Middle: links for this role. Hidden on phones, where BottomNav is used instead. */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-space-xs">
          {links.map((link) => (
            <Link
              key={link.label}
              aria-current={link === currentLink ? 'page' : undefined}
              className={linkClass(link)}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: notification bell + the logged-in user */}
        <div className="min-w-0 flex items-center gap-space-sm">
          {/* BACKEND TODO: open the user's notifications, and only show the red dot when some are unread
              (needs a new endpoint, e.g. GET /api/notifications) */}
          <button
            aria-label="Notifications"
            className="relative shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[24px]">notifications</span>
            {/* Small red dot */}
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error"></span>
          </button>

          {/* User chip: initials, name and role.
              "truncate" shortens long text with "..." on very small screens. */}
          <div className="min-w-0 flex items-center gap-space-sm">
            <span
              aria-hidden="true"
              className="w-10 h-10 shrink-0 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center"
            >
              {user.initials}
            </span>
            <div className="min-w-0 flex flex-col">
              <span className="font-label-lg text-label-lg text-on-surface truncate">{user.name}</span>
              <span className="font-label-md text-label-md font-medium text-on-surface-variant truncate">{user.roleLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
