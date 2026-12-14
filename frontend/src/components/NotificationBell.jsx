// NotificationBell - the bell icon in the Navbar, with a number and a list of things to do.
//
// It asks the server (GET /api/notifications) when the page opens, when you go to another
// page, and every minute. Each item is something you still need to do, so it goes away
// by itself once you have done it. If the server can't be reached, the bell simply stays
// as it was (it never blocks the page).
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { apiRequest } from '../lib/api.js';

const REFRESH_EVERY = 60 * 1000; // one minute

export default function NotificationBell() {
  const location = useLocation();
  const [notifications, setNotifications] = useState({ count: 0, items: [] });
  // true = the list under the bell is open
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    function load() {
      apiRequest('/api/notifications')
        .then((result) => {
          if (!active) return;
          setNotifications(result);
          setHasError(false);
        })
        .catch(() => {
          if (active) setHasError(true);
        });
    }
    load();
    const timer = setInterval(load, REFRESH_EVERY);
    return () => {
      active = false;
      clearInterval(timer);
    };
    // location.pathname: ask again every time the user goes to another page
  }, [location.pathname]);

  // Close the list when the page changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setIsOpen(false);
      document.getElementById('notification-button').focus();
    }
  }

  const label = notifications.count > 0 ? `Notifications, ${notifications.count} to do` : 'Notifications';

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      <button
        aria-controls="notification-panel"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={label}
        className="relative shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
        id="notification-button"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[24px]">notifications</span>
        {/* The red number shows only when there is something to do */}
        {notifications.count > 0 && (
          <span aria-hidden="true" className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-error text-white font-label-md text-[11px] font-bold flex items-center justify-center">
            {notifications.count > 9 ? '9+' : notifications.count}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          {/* Invisible button behind the list: clicking outside closes it */}
          <button aria-label="Close notifications" className="fixed inset-0 cursor-default" tabIndex="-1" type="button" onClick={() => setIsOpen(false)}></button>

          <div className="fixed inset-x-4 top-[72px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-space-sm sm:w-80 p-space-sm rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-lg" id="notification-panel">
            <p className="px-space-sm py-space-xs font-title-sm text-title-sm font-bold text-on-surface">To do</p>
            {hasError && <p className="px-space-sm py-space-xs font-body-sm text-body-sm text-on-surface-variant" role="status">Could not update. Showing the last list.</p>}
            {notifications.items.length === 0 ? (
              <p className="px-space-sm py-space-md font-body-sm text-body-sm text-on-surface-variant">You're all caught up.</p>
            ) : (
              <ul className="max-h-[60vh] overflow-y-auto">
                {notifications.items.map((item) => (
                  <li key={item.id}>
                    <Link className="min-h-[44px] p-space-sm flex items-start gap-space-sm rounded-lg hover:bg-surface-container-low transition-colors" to={item.to} onClick={() => setIsOpen(false)}>
                      <span aria-hidden="true" className="material-symbols-outlined mt-0.5 text-[20px] text-primary">{item.icon}</span>
                      <span className="flex flex-col min-w-0">
                        <span className="font-label-lg text-label-lg font-bold text-on-surface">{item.title}</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">{item.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}