// Toast - a small dark message that pops up after an action, then hides by itself.
//
// Props:
//   message = the text to show ('' means nothing is showing)
//   onUndo  = (optional) runs when "Undo" is clicked. Without it, there is no Undo button.
//   onClose = runs after 4 seconds. The page should set its message back to '' here.
//
// Example:
//   const [toastMessage, setToastMessage] = useState('');
//   ...
//   <Toast message={toastMessage} onClose={() => setToastMessage('')} />
import { useEffect } from 'react';

export default function Toast({ message, onUndo, onClose }) {
  // Start a 4-second timer every time there is a new message.
  useEffect(() => {
    if (message === '') return; // nothing is showing, so no timer is needed

    const timer = setTimeout(onClose, 4000); // 4000 milliseconds = 4 seconds

    // React runs this before the next message shows (or when you leave the page).
    // It stops the old timer, so the old timer can't close the new message too early.
    return () => clearTimeout(timer);
  }, [message]);

  return (
    // This outer box is always on the page, even when it is empty. Screen readers watch
    // role="status" and read any new text that appears inside it.
    //
    // Phones: centered, and "bottom-20" (80px) keeps it above the tab bar (64px).
    // Bigger screens (md): bottom-right corner.
    // "z-[60]" shows it above pop-ups (z-50).
    // "pointer-events-none" lets you click the page through the empty parts of this box.
    <div
      className="fixed z-[60] bottom-20 left-4 right-4 md:bottom-6 md:left-auto md:right-6 flex justify-center pointer-events-none"
      role="status"
    >
      {message !== '' && (
        <div className="pointer-events-auto max-w-md min-h-[52px] pl-space-md pr-space-sm py-1 rounded-2xl shadow-lg bg-inverse-surface text-inverse-on-surface flex items-center gap-space-sm">
          <span aria-hidden="true" className="material-symbols-outlined text-[22px] text-tertiary-fixed">check_circle</span>
          <span className="py-space-sm pr-space-sm font-body-sm text-body-sm">{message}</span>

          {/* Only show "Undo" if the page gave us an onUndo function */}
          {onUndo && (
            <button
              className="shrink-0 min-h-[44px] px-space-md rounded-xl text-secondary-container hover:underline font-label-lg text-label-lg font-bold"
              type="button"
              onClick={onUndo}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  );
}
