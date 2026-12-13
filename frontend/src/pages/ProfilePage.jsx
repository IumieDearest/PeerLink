// ProfilePage - the user's profile and settings. Every role uses this page.
// Route: /profile
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import FieldError from '../components/FieldError.jsx';
import Footer from '../components/Footer.jsx';
import Toast from '../components/Toast.jsx';
import navRole from '../components/js/navRole.js';
import { useAuth } from '../auth/AuthContext.jsx';
import { apiRequest } from '../lib/api.js';
import { gradeFilters } from '../data/sampleData.js';
import { gradeFilters } from '../data/constants.js';

// How each role is written in the Role section
const roleNames = {
  tutee: 'Tutee',
  tutor: 'Tutor',
  both: 'Both (tutee and tutor)',
  coordinator: 'Faculty Coordinator',
};

// The two buttons of the mode switch (only for users whose role is 'both')
const modes = [
  { id: 'tutee', label: 'Tutee mode', icon: 'menu_book' },
  { id: 'tutor', label: 'Tutor mode', icon: 'school' },
];

// Look of the cards, labels and text boxes
const cardClass = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md';
const labelClass = 'font-label-lg text-label-lg text-on-surface';
const inputClass =
  'w-full min-h-[48px] px-space-md rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary';
const buttonClass =
  'min-h-[48px] sm:self-end px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold transition-colors';

// The longest text the name and section boxes accept. The server checks the same numbers.
const MAX_NAME_LENGTH = 100;
const MAX_STRAND_LENGTH = 50;

export default function ProfilePage() {
  // The logged-in user from the login session. We use it for the Navbar, and refreshUser()
  // asks the server again, so a new name shows up in the Navbar after saving.
  const { user: loggedInUser, refreshUser } = useAuth();

  // The profile we load from GET /api/users/me (null until it arrives)
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  // Counts the "Try again" clicks. Changing it runs the loading effect below once more.
  const [reloadCount, setReloadCount] = useState(0);

  // Coordinators are teachers, so they don't have a grade or section
  const isStudent = user ? user.role !== 'coordinator' : true;

  // Which links the Navbar and BottomNav show: 'tutee', 'tutor' or 'coordinator'.
  // A user whose role is 'both' can change this with the switch in the Role section.
  const [mode, setMode] = useState(navRole(loggedInUser));

  // The personal info form. It is filled in when the profile arrives.
  const [profile, setProfile] = useState({ fullName: '', grade: '', strand: '' });
  // Its error messages, e.g. { fullName: 'Please enter your full name.' }
  const [profileErrors, setProfileErrors] = useState({});
  // An error from the server that is not about one box (e.g. "no internet")
  const [profileFormError, setProfileFormError] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // The change password form. It always starts empty.
  const emptyPasswords = { currentPassword: '', newPassword: '', confirmPassword: '' };
  const [passwords, setPasswords] = useState(emptyPasswords);
  // Its error messages
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordFormError, setPasswordFormError] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  // The message in the Toast ('' = nothing is showing)
  const [toastMessage, setToastMessage] = useState('');

  // Puts a profile from the server into the personal info form.
  // Coordinators have no grade or section (the server sends null), so we use '' for the boxes.
  function fillProfileForm(account) {
    setProfile({ fullName: account.fullName, grade: account.grade || '', strand: account.strand || '' });
  }

  // Load the profile when the page opens (and again when "Try again" is pressed)
  useEffect(() => {
    let active = true; // becomes false if we leave the page before the answer arrives
    setIsLoading(true);
    setLoadError('');
    apiRequest('/api/users/me')
      .then((account) => {
        if (!active) return;
        setUser(account);
        fillProfileForm(account);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadCount]);

  // ----- Personal info -----

  // Updates one field, and hides its error because the user is fixing it
  function updateProfile(fieldName, value) {
    setProfile({ ...profile, [fieldName]: value });
    setProfileErrors({ ...profileErrors, [fieldName]: '' });
  }

  // Runs when "Save changes" is pressed
  async function handleSaveProfile(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setProfileFormError('');

    // Quick checks here, so most mistakes are caught without waiting for the server.
    // The server checks everything again (the browser can never be fully trusted).
    const problems = {};
    if (profile.fullName.trim() === '') problems.fullName = 'Please enter your full name.';
    if (isStudent && profile.strand.trim() === '') problems.strand = 'Please enter your section or strand.';
    setProfileErrors(problems);

    const badFields = Object.keys(problems); // e.g. ['fullName']
    if (badFields.length > 0) {
      document.getElementById(badFields[0]).focus(); // jump to the first error
      return;
    }

    // Send the new values. Only students send a grade and section.
    const body = { fullName: profile.fullName.trim() };
    if (isStudent) {
      body.grade = profile.grade;
      body.strand = profile.strand.trim();
    }

    setIsSavingProfile(true);
    try {
      const savedProfile = await apiRequest('/api/users/me', { method: 'PUT', body: JSON.stringify(body) });
      setUser(savedProfile);
      fillProfileForm(savedProfile);
      // Ask the server for the logged-in user again, so the Navbar shows the new name.
      // If this fails we ignore it: the profile itself was saved.
      await refreshUser().catch(() => {});
      setToastMessage('Profile saved.');
    } catch (error) {
      // The server says which box is wrong with error.field (e.g. 'fullName')
      if (error.field && document.getElementById(error.field)) {
        setProfileErrors({ [error.field]: error.message });
        document.getElementById(error.field).focus();
      } else {
        setProfileFormError(error.message);
      }
    } finally {
      setIsSavingProfile(false);
    }
  }

  // ----- Change password -----

  // Updates one password box, and hides its error
  function updatePassword(fieldName, value) {
    setPasswords({ ...passwords, [fieldName]: value });
    const newErrors = { ...passwordErrors, [fieldName]: '' };
    // The new password and its copy are compared, so changing the first one
    // also hides the "do not match" error of the second one
    if (fieldName === 'newPassword') newErrors.confirmPassword = '';
    setPasswordErrors(newErrors);
  }

  // Runs when "Change password" is pressed
  async function handleChangePassword(event) {
    event.preventDefault();
    setPasswordFormError('');

    // The same password rule as the Sign Up page (the server checks it again)
    const newPassword = passwords.newPassword;
    const isStrong = newPassword.length >= 8 && /[A-Z]/.test(newPassword) && /[0-9]/.test(newPassword);

    const problems = {};
    if (passwords.currentPassword === '') problems.currentPassword = 'Please enter your current password.';
    if (!isStrong) problems.newPassword = 'Your password needs 8+ characters, 1 uppercase letter and 1 number.';
    if (passwords.confirmPassword === '' || passwords.confirmPassword !== newPassword) {
      problems.confirmPassword = 'The two passwords do not match yet.';
    }
    setPasswordErrors(problems);

    const badFields = Object.keys(problems);
    if (badFields.length > 0) {
      document.getElementById(badFields[0]).focus();
      return;
    }

    setIsSavingPassword(true);
    try {
      // The server checks that the current password is correct
      await apiRequest('/api/users/me/password', { method: 'PUT', body: JSON.stringify(passwords) });
      setPasswords(emptyPasswords);
      setToastMessage('Password changed.');
    } catch (error) {
      if (error.field && document.getElementById(error.field)) {
        setPasswordErrors({ [error.field]: error.message });
        document.getElementById(error.field).focus();
      } else {
        setPasswordFormError(error.message);
      }
    } finally {
      setIsSavingPassword(false);
    }
  }

  // ----- Role -----

  // Switches between Tutee mode and Tutor mode. This changes the Navbar and BottomNav.
  function switchMode(newMode) {
    setMode(newMode);
    setToastMessage(newMode === 'tutee' ? 'You are now in Tutee mode.' : 'You are now in Tutor mode.');
  }

  // Draws one password box with its label and error message.
  // We use it 3 times below, so the same code is not repeated.
  // `autoComplete` helps the browser's password manager fill in the right password.
  function renderPasswordBox(fieldName, label, autoComplete) {
    return (
      <div className="flex flex-col gap-space-sm">
        <label className={labelClass} htmlFor={fieldName}>{label}</label>
        <input
          aria-describedby={fieldName + '-error'}
          aria-invalid={Boolean(passwordErrors[fieldName])}
          autoComplete={autoComplete}
          className={inputClass}
          id={fieldName}
          type="password"
          value={passwords[fieldName]}
          onChange={(event) => updatePassword(fieldName, event.target.value)}
        />
        <FieldError id={fieldName + '-error'} message={passwordErrors[fieldName]} />
      </div>
    );
  }

  // While the profile is loading, or if it could not be loaded, show a short message instead of the forms
  if (isLoading || loadError) {
    return (
      <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
        <Navbar role={mode} />
        <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
          <div className="max-w-3xl mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-md">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Profile & Settings</h1>
            {isLoading ? (
              <p className="font-body-md text-body-md text-on-surface-variant" role="status">Loading your profile…</p>
            ) : (
              <div className="rounded-xl bg-error-container p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm" role="alert">
                <p className="font-body-md text-body-md text-on-error-container">{loadError}</p>
                <button
                  className="min-h-[44px] shrink-0 px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold transition-colors"
                  type="button"
                  onClick={() => setReloadCount(reloadCount + 1)}
                >
                  Try again
                </button>
              </div>
            )}
          </div>
        </main>
        <Footer />
        <BottomNav role={mode} />
      </div>
    );
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      {/* role = which links to show */}
      <Navbar role={mode} />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-3xl mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Profile & Settings</h1>

          {/* ===== 1. Personal info ===== */}
          {/* noValidate turns off the browser's own error pop-ups, because we show our own */}
          <form className={cardClass} noValidate onSubmit={handleSaveProfile}>
            <h2 className="font-title-md text-title-md font-bold text-on-surface">Personal info</h2>

            <div className="flex flex-col gap-space-sm">
              <label className={labelClass} htmlFor="fullName">Full name</label>
              <input
                aria-describedby="fullName-error"
                aria-invalid={Boolean(profileErrors.fullName)}
                autoComplete="name"
                className={inputClass}
                id="fullName"
                maxLength={MAX_NAME_LENGTH}
                type="text"
                value={profile.fullName}
                onChange={(event) => updateProfile('fullName', event.target.value)}
              />
              <FieldError id="fullName-error" message={profileErrors.fullName} />
            </div>

            {/* Only students have a grade and section */}
            {isStudent && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-space-sm">
                  <label className={labelClass} htmlFor="grade">Grade level</label>
                  <select
                    className={inputClass}
                    id="grade"
                    value={profile.grade}
                    onChange={(event) => updateProfile('grade', event.target.value)}
                  >
                    {/* slice(1) skips the first item, 'All Grades' */}
                    {gradeFilters.slice(1).map((grade) => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-space-sm">
                  <label className={labelClass} htmlFor="strand">Section or strand</label>
                  <input
                    aria-describedby="strand-error"
                    aria-invalid={Boolean(profileErrors.strand)}
                    className={inputClass}
                    id="strand"
                    maxLength={MAX_STRAND_LENGTH}
                    type="text"
                    value={profile.strand}
                    onChange={(event) => updateProfile('strand', event.target.value)}
                  />
                  <FieldError id="strand-error" message={profileErrors.strand} />
                </div>
              </div>
            )}

            <FieldError id="profile-form-error" message={profileFormError} />
            <button className={buttonClass + ' disabled:opacity-60'} disabled={isSavingProfile} type="submit">
              {isSavingProfile ? 'Saving…' : 'Save changes'}
            </button>
          </form>

          {/* ===== 2. Account ===== */}
          <section className={cardClass}>
            <h2 className="font-title-md text-title-md font-bold text-on-surface">Account</h2>

            <div className="flex flex-col gap-space-sm">
              <label className={labelClass} htmlFor="email">School email</label>
              {/* readOnly: you can select and copy the text, but not change it */}
              <input
                readOnly
                aria-describedby="email-hint"
                className="w-full min-h-[48px] px-space-md rounded-xl bg-surface-container text-on-surface-variant font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                id="email"
                type="email"
                value={user.email}
              />
              <p className="font-body-sm text-body-sm text-on-surface-variant" id="email-hint">Your school email can't be changed.</p>
            </div>

            <form className="pt-space-md border-t border-outline-variant flex flex-col gap-space-md" noValidate onSubmit={handleChangePassword}>
              <h3 className="font-title-sm text-title-sm font-bold text-on-surface">Change password</h3>
              {renderPasswordBox('currentPassword', 'Current password', 'current-password')}
              {renderPasswordBox('newPassword', 'New password', 'new-password')}
              {renderPasswordBox('confirmPassword', 'Type the new password again', 'new-password')}
              <FieldError id="password-form-error" message={passwordFormError} />
              <button className={buttonClass + ' disabled:opacity-60'} disabled={isSavingPassword} type="submit">
                {isSavingPassword ? 'Changing…' : 'Change password'}
              </button>
            </form>
          </section>

          {/* ===== 3. Role ===== */}
          <section className={cardClass}>
            <div>
              <h2 className="font-title-md text-title-md font-bold text-on-surface">Role</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Your role: <strong className="text-on-surface">{roleNames[user.role]}</strong>
              </p>
            </div>

            {/* Mode switch, only for users who are both. aria-pressed tells screen readers which one is on. */}
            {user.role === 'both' && (
              <div className="flex flex-col gap-space-sm">
                <p className="font-body-sm text-body-sm text-on-surface-variant">Choose which links you want to see in the menu:</p>
                <div className="p-space-xs rounded-2xl bg-surface-container grid grid-cols-2 gap-space-xs">
                  {modes.map((item) => (
                    <button
                      key={item.id}
                      aria-pressed={item.id === mode}
                      className={
                        'min-h-[48px] px-space-sm rounded-xl flex items-center justify-center gap-space-sm font-label-lg text-label-lg transition-colors ' +
                        (item.id === mode ? 'bg-primary text-on-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low')
                      }
                      type="button"
                      onClick={() => switchMode(item.id)}
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Students who are not approved tutors yet can apply, or see that their application was sent */}
            {isStudent && user.tutorStatus === 'pending' && (
              <p className="p-space-md rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface">
                Your tutor application was sent. The coordinator will review it within 3 school days.
              </p>
            )}
            {isStudent && user.tutorStatus !== 'pending' && user.tutorStatus !== 'approved' && (
              <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
                <p className="font-body-sm text-body-sm text-on-surface">Good at a subject? Help other students and earn service hours.</p>
                <Link
                  className="min-h-[44px] shrink-0 px-space-md rounded-xl bg-secondary-container text-on-surface hover:bg-secondary-fixed font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-sm transition-colors"
                  to="/become-a-tutor"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">volunteer_activism</span>
                  Become a Tutor
                </Link>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      <BottomNav role={mode} />
    </div>
  );
}