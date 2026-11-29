// BottomNav - the tab bar at the bottom of the screen, for phones only.
// On bigger screens it is hidden, because the Navbar shows the links instead.
//
// Props:
//   role = 'tutee', 'tutor' or 'coordinator' (decides which tabs are shown)
//
// Example: <BottomNav role="tutee" />
//
// This bar covers the bottom 64px (h-16) of the screen. Every page that uses it
// needs "pb-16 md:pb-0" on its outer <div>, so the bar never hides the end of the page.
import { Link, useLocation } from 'react-router-dom';
import findCurrentLink from './findCurrentLink.js';

// The tabs for each role. `icon` is a Material Symbols icon name.
// Links with a # open a page and scroll to one section of it (see Navbar.jsx).
const roleTabs = {
  tutee: [
    { label: 'Find Tutors', icon: 'search', to: '/find-tutors' },
    // TODO: there is no My Sessions page yet, so this opens the next session on Find Tutors
    { label: 'My Sessions', icon: 'calendar_month', to: '/find-tutors#my-sessions' },
    // TODO: there is no Profile page yet, so this opens the tutee's home page
    { label: 'Profile', icon: 'person', to: '/find-tutors' },
  ],
  tutor: [
    { label: 'Requests', icon: 'inbox', to: '/tutor-dashboard' },
    // TODO: there is no My Schedule page yet, so this opens the availability grid on the dashboard
    { label: 'My Schedule', icon: 'calendar_month', to: '/tutor-dashboard#availability-section' },
    // TODO: there is no Profile page yet, so this opens the tutor's home page
    { label: 'Profile', icon: 'person', to: '/tutor-dashboard' },
  ],
  // Same two links as the coordinator's Navbar
  coordinator: [
    { label: 'Tutor Approvals', icon: 'how_to_reg', to: '/coordinator' },
    // TODO: there is no Session Log page yet, so this opens the sessions table on the Coordinator page
    { label: 'Session Log', icon: 'list_alt', to: '/coordinator#session-log' },
  ],
};

export default function BottomNav({ role }) {
  // The current URL, so we know which tab to highlight
  const location = useLocation();

  // Pick the tabs for this role, and find the current one
  const tabs = roleTabs[role];
  const currentTab = findCurrentLink(tabs, location);

  // Look of one tab: navy and bold if it is the current one, gray if not
  function tabClass(tab) {
    const sharedClasses = 'flex-1 flex flex-col items-center justify-center gap-0.5 font-label-md text-label-md transition-colors';
    if (tab === currentTab) return sharedClasses + ' text-primary font-bold';
    return sharedClasses + ' text-on-surface-variant font-medium hover:text-on-surface';
  }

  return (
    // "md:hidden" hides this bar on tablets and computers
    <nav
      aria-label="Main"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 flex bg-surface-container-lowest border-t border-outline-variant"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          aria-current={tab === currentTab ? 'page' : undefined}
          className={tabClass(tab)}
          to={tab.to}
        >
          {/* aria-hidden: screen readers should read the label, not the icon's name */}
          <span aria-hidden="true" className="material-symbols-outlined text-[24px]">{tab.icon}</span>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
