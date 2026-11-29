// SignUpPage - 3-step registration (Account Info -> Student Profile -> Choose Role).
// Route: /signup
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FieldError from '../components/FieldError.jsx';
import logoIcon from '../assets/peerlink-icon.png';

// Grade buttons in Step 2: [value saved, label on the button]
const gradeOptions = [
  ['Grade 7', 'Grade 7 (JHS)'],
  ['Grade 8', 'Grade 8 (JHS)'],
  ['Grade 9', 'Grade 9 (JHS)'],
  ['Grade 10', 'Grade 10 (JHS)'],
  ['Grade 11 SHS', 'Grade 11 (SHS)'],
  ['Grade 12 SHS', 'Grade 12 (SHS)'],
];

// Text on the "next" button for each step
const nextButtonText = {
  1: { label: 'Continue to Student Profile', icon: 'arrow_forward' },
  2: { label: 'Continue to Role Selection', icon: 'arrow_forward' },
  3: { label: 'Create My USPF Account', icon: 'how_to_reg' },
};

// The id of each field on the page. When something is wrong, we use it to jump to that field.
const fieldIds = {
  fullName: 'fullNameInput',
  email: 'emailInput',
  password: 'passwordInput',
  confirmPassword: 'confirmPasswordInput',
  grade: 'gradePillContainer',
  strand: 'strandInput',
  lrn: 'lrnInput',
  guardianConsent: 'guardianConsent',
};

export default function SignUpPage() {
  const navigate = useNavigate();

  // Which step is showing: 1, 2 or 3
  const [currentStep, setCurrentStep] = useState(1);

  // Everything the student types, kept in one object
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    grade: '',
    strand: '',
    lrn: '',
    role: 'both', // 'tutee', 'tutor' or 'both' (recommended)
    guardianConsent: false,
  });

  // Show / hide the two password boxes
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // The error message of each field, e.g. { email: 'Please use your @uspf.edu.ph school email.' }
  // A field with no message here has no error.
  const [errors, setErrors] = useState({});

  // true = the success pop-up is showing
  const [showSuccess, setShowSuccess] = useState(false);

  // Update one field of the form, e.g. updateField('email', 'a@uspf.edu.ph')
  function updateField(fieldName, value) {
    setForm({ ...form, [fieldName]: value });

    // Hide this field's error, because the student is fixing it now
    const newErrors = { ...errors, [fieldName]: '' };
    // The two passwords are compared with each other, so changing the first one
    // also hides the "do not match" error of the second one
    if (fieldName === 'password') newErrors.confirmPassword = '';
    setErrors(newErrors);
  }

  // ----- Password checks -----
  const hasLength = form.password.length >= 8;
  const hasUpper = /[A-Z]/.test(form.password);
  const hasNumber = /[0-9]/.test(form.password);
  const strengthScore = (hasLength ? 1 : 0) + (hasUpper ? 1 : 0) + (hasNumber ? 1 : 0);
  const passwordsMatch = form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  // Strength label + bar color (score 0 = nothing typed yet)
  let strengthLabel = '';
  let strengthColor = 'bg-surface-container';
  let strengthTextColor = 'text-on-surface-variant';
  if (form.password.length > 0 && strengthScore <= 1) {
    strengthLabel = 'Weak';
    strengthColor = 'bg-error';
    strengthTextColor = 'text-error';
  } else if (strengthScore === 2) {
    strengthLabel = 'Good';
    strengthColor = 'bg-secondary-container';
    strengthTextColor = 'text-secondary-container';
  } else if (strengthScore === 3) {
    strengthLabel = 'Strong';
    strengthColor = 'bg-secondary';
    strengthTextColor = 'text-secondary';
  }
  // How many of the 3 bars are colored
  const filledBars = form.password.length === 0 ? 0 : strengthScore <= 1 ? 1 : strengthScore;

  // ----- Step checks -----
  // Returns an error message for every field that has a problem,
  // e.g. { fullName: 'Please enter your full name.' }, or {} if the step is OK.
  // The fields are checked from top to bottom, so the first error is the highest one on the page.
  function checkStep(step) {
    const problems = {};
    if (step === 1) {
      if (form.fullName.trim() === '') problems.fullName = 'Please enter your full name.';
      if (!form.email.trim().toLowerCase().endsWith('@uspf.edu.ph')) problems.email = 'Please use your @uspf.edu.ph school email.';
      if (strengthScore < 3) problems.password = 'Your password needs 8+ characters, 1 uppercase letter and 1 number.';
      if (!passwordsMatch) problems.confirmPassword = 'The two passwords do not match yet.';
    }
    if (step === 2) {
      if (form.grade === '') problems.grade = 'Please choose your grade level.';
      if (form.strand.trim() === '') problems.strand = 'Please enter your section or strand.';
      if (!/^[0-9]{12}$/.test(form.lrn)) problems.lrn = 'Your LRN should be exactly 12 digits.';
    }
    if (step === 3) {
      if (!form.guardianConsent) problems.guardianConsent = 'Please tick the agreement box to continue.';
    }
    return problems;
  }

  // "Continue" / "Create My USPF Account" button
  function handleNextStep() {
    const problems = checkStep(currentStep);
    setErrors(problems);

    // Object.keys gives the names of the fields with problems, e.g. ['email', 'password']
    const badFields = Object.keys(problems);
    if (badFields.length > 0) {
      // Jump to the first one. On phones it can be far above this button, so without
      // this the student might not see the error.
      document.getElementById(fieldIds[badFields[0]]).focus();
      return;
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // BACKEND TODO: send the new account to the server, e.g.
      //   await fetch('http://localhost:5000/api/auth/register', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify(form),
      //   });
      // (Supabase Auth can create the login; save grade/strand/LRN/role in a "profiles" table.)
      // If the server finds a problem, it also says which field it is about, e.g.
      //   { error: 'An account with this email already exists. Try logging in.', field: 'email' }
      // Show it with setErrors({ [result.field]: result.error }), after going back to the
      // step that has that field. (Full example: section 6 of backend/README.md)
      setShowSuccess(true);
    }
  }

  // "Back" button
  function handlePrevStep() {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  }

  // Clicking a step at the top only lets you go back to a step you already finished
  function goToStep(step) {
    if (step < currentStep) {
      setCurrentStep(step);
      setErrors({});
    }
  }

  // Look of the round number badge at the top (current / done / not yet)
  function stepBadgeClass(step) {
    if (step === currentStep) return 'w-9 h-9 rounded-full bg-primary-container text-on-primary font-title-sm text-title-sm flex items-center justify-center shadow-sm';
    if (step < currentStep) return 'w-9 h-9 rounded-full bg-tertiary-container text-on-tertiary font-title-sm text-title-sm flex items-center justify-center';
    return 'w-9 h-9 rounded-full bg-surface-container text-on-surface-variant font-title-sm text-title-sm flex items-center justify-center';
  }
  function stepBadgeContent(step) {
    if (step < currentStep) return <span className="material-symbols-outlined text-base">check</span>;
    return step;
  }

  // Look of a role card in Step 3 (selected or not)
  function roleCardClass(role) {
    return form.role === role
      ? 'cursor-pointer rounded-xl p-5 bg-surface-container-high transition-all flex flex-col justify-between group shadow-sm'
      : 'cursor-pointer rounded-xl p-5 bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between group';
  }
  function roleCheckIcon(role) {
    const selected = form.role === role;
    return (
      <span
        className={selected ? 'material-symbols-outlined text-primary-container text-2xl' : 'material-symbols-outlined text-outline text-2xl'}
        style={{ fontVariationSettings: selected ? "'FILL' 1" : "'FILL' 0" }}
      >
        {selected ? 'check_circle' : 'radio_button_unchecked'}
      </span>
    );
  }

  // First name for the welcome pop-up
  const firstName = form.fullName.trim().split(' ')[0] || 'Student';

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex flex-col justify-center items-center">
      <main className="w-full max-w-7xl mx-auto px-gutter py-space-xl flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
            {/* Top Branding & Institutional Subhead */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="flex items-center gap-3 mb-3">
                {/* Logo Representation honoring PeerLink Branding */}
                <div className="flex items-center gap-2">
                  <img src={logoIcon} alt="PeerLink Logo" className="h-12 w-auto object-contain" />
                  <span className="font-display-lg text-display-lg text-primary tracking-tight">
                    Peer
                    <span className="text-secondary-container">Link</span>
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md mb-2">
                <span className="material-symbols-outlined text-sm text-primary">verified</span>
                <span className="">University of Southern Philippines Foundation • Basic Education Dept.</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">Create your account</h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Join PeerLink and start learning with verified peers at USPF. Safe, peer-powered, and always free.
              </p>
            </div>
            {/* Stepper Navigation Header */}
            <div className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-sm mb-6">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-surface-container -z-0">
                  <div className="h-full bg-primary-container transition-all duration-300" id="stepper-progress-bar" style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}></div>
                </div>
                {/* Step 1 Indicator */}
                <button className={`relative z-10 flex items-center gap-3 bg-surface-container-lowest px-3 py-1.5 rounded-full transition-all ${currentStep < 1 ? 'opacity-60' : ''}`} id="step-btn-1" onClick={() => goToStep(1)} type="button">
                  <span className={stepBadgeClass(1)} id="step-badge-1">{stepBadgeContent(1)}</span>
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Step 1</span>
                    <span className="font-title-sm text-title-sm text-on-surface font-semibold">Account Info</span>
                  </div>
                </button>
                {/* Step 2 Indicator */}
                <button className={`relative z-10 flex items-center gap-3 bg-surface-container-lowest px-3 py-1.5 rounded-full transition-all ${currentStep < 2 ? 'opacity-60' : ''}`} id="step-btn-2" onClick={() => goToStep(2)} type="button">
                  <span className={stepBadgeClass(2)} id="step-badge-2">{stepBadgeContent(2)}</span>
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Step 2</span>
                    <span className="font-title-sm text-title-sm text-on-surface font-semibold">Student Profile</span>
                  </div>
                </button>
                {/* Step 3 Indicator */}
                <button className={`relative z-10 flex items-center gap-3 bg-surface-container-lowest px-3 py-1.5 rounded-full transition-all ${currentStep < 3 ? 'opacity-60' : ''}`} id="step-btn-3" onClick={() => goToStep(3)} type="button">
                  <span className={stepBadgeClass(3)} id="step-badge-3">{stepBadgeContent(3)}</span>
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Step 3</span>
                    <span className="font-title-sm text-title-sm text-on-surface font-semibold">Choose Role</span>
                  </div>
                </button>
              </div>
            </div>
            {/* Main Card Body */}
            <div className="w-full bg-surface-container-lowest rounded-xl shadow-sm p-6 sm:p-10 relative overflow-hidden">
              {/* Visual Accent Ambient Glow */}
              <div className="absolute -top-24 -right-24 w-60 h-60 bg-primary-fixed rounded-full blur-3xl opacity-40 pointer-events-none"></div>
              <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-secondary-fixed rounded-full blur-3xl opacity-40 pointer-events-none"></div>
              {/* STEP 1: Account Details */}
              {currentStep === 1 && (
              <div className="flex flex-col space-y-6" id="step-pane-1">
                <div className="flex items-center justify-between pb-4">
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Account Credentials</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Provide your official institutional details to link your USPF school profile.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-md text-label-md">Phase 1 of 3</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="fullNameInput">
                      <span className="">Full Legal Student Name</span>
                      <span className="text-error">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline pointer-events-none text-xl">person</span>
                      <input className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low text-on-surface rounded-xl font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="fullNameInput" aria-describedby="fullName-error" aria-invalid={Boolean(errors.fullName)} placeholder="e.g. Mikaela 'Mika' Santos" type="text" value={form.fullName} onChange={(event) => updateField('fullName', event.target.value)} />
                    </div>
                    <FieldError id="fullName-error" message={errors.fullName} />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Enter your official name as shown on your USPF school ID card.</span>
                  </div>
                  {/* USPF School Email */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center justify-between" htmlFor="emailInput">
                      <span className="flex items-center gap-1.5">
                        <span className="">USPF Institutional Email</span>
                        <span className="text-error">*</span>
                      </span>
                      {/* Only shown once the email ends with @uspf.edu.ph */}
                      {form.email.trim().toLowerCase().endsWith('@uspf.edu.ph') && (
                        <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">domain_verification</span>
                          {' '}Domain Verified
                        </span>
                      )}
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline pointer-events-none text-xl">mail</span>
                      <input className="w-full pl-12 pr-32 py-3.5 bg-surface-container-low text-on-surface rounded-xl font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="emailInput" aria-describedby="email-error" aria-invalid={Boolean(errors.email)} placeholder="yourusername@uspf.edu.ph" type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} />
                      <span className="absolute right-4 font-label-md text-label-md text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-lg pointer-events-none">@uspf.edu.ph</span>
                    </div>
                    <FieldError id="email-error" message={errors.email} />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Must end with official school domain. Personal Gmail or Yahoo accounts are restricted.
                    </span>
                  </div>
                  {/* Password Field */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="passwordInput">
                      <span className="">Create Password</span>
                      <span className="text-error">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline pointer-events-none text-xl">lock</span>
                      <input className="w-full pl-12 pr-11 py-3.5 bg-surface-container-low text-on-surface rounded-xl font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="passwordInput" aria-describedby="password-error" aria-invalid={Boolean(errors.password)} placeholder="Enter secure password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => updateField('password', event.target.value)} />
                      <button className="absolute right-3 text-outline hover:text-on-surface p-1" onClick={() => setShowPassword(!showPassword)} type="button">
                        <span className="material-symbols-outlined text-xl" id="togglePassIcon1">{showPassword ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                    <FieldError id="password-error" message={errors.password} />
                    {/* Live Password Strength Meter */}
                    <div className="mt-1 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Password Strength:</span>
                        <span className={`font-label-sm text-label-sm font-semibold ${strengthTextColor}`} id="strengthText">{strengthLabel}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all ${filledBars >= 1 ? strengthColor : 'bg-surface-container'}`} id="bar1"></div>
                        <div className={`h-full rounded-full transition-all ${filledBars >= 2 ? strengthColor : 'bg-surface-container'}`} id="bar2"></div>
                        <div className={`h-full rounded-full transition-all ${filledBars >= 3 ? strengthColor : 'bg-surface-container'}`} id="bar3"></div>
                      </div>
                    </div>
                  </div>
                  {/* Confirm Password */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="confirmPasswordInput">
                      <span className="">Confirm Password</span>
                      <span className="text-error">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline pointer-events-none text-xl">lock_clock</span>
                      <input className="w-full pl-12 pr-11 py-3.5 bg-surface-container-low text-on-surface rounded-xl font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="confirmPasswordInput" aria-describedby="confirmPassword-error" aria-invalid={Boolean(errors.confirmPassword)} placeholder="Re-enter password" type={showConfirm ? 'text' : 'password'} value={form.confirmPassword} onChange={(event) => updateField('confirmPassword', event.target.value)} />
                      <button className="absolute right-3 text-outline hover:text-on-surface p-1" onClick={() => setShowConfirm(!showConfirm)} type="button">
                        <span className="material-symbols-outlined text-xl" id="togglePassIcon2">{showConfirm ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                    <FieldError id="confirmPassword-error" message={errors.confirmPassword} />
                    {/* Shows once something is typed in the confirm box
                        (hidden while the error above is showing, so it doesn't say the same thing twice) */}
                    {form.confirmPassword.length > 0 && !errors.confirmPassword && (
                      <div className="flex items-center gap-1.5 text-on-surface-variant font-label-sm text-label-sm mt-1" id="matchNotice">
                        {passwordsMatch ? (
                          <>
                            <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
                            <span className="text-secondary font-medium">Passwords match</span>
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-sm text-error">cancel</span>
                            <span className="text-error font-medium">Passwords do not match yet</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                {/* Password Requirements Checklist */}
                <div className="bg-surface-container-low p-4 rounded-xl flex flex-wrap items-center gap-4">
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">Requirements:</span>
                  <div className={`flex items-center gap-1 font-label-sm text-label-sm ${hasLength ? 'text-secondary' : 'text-outline'}`} id="req-length">
                    <span className="material-symbols-outlined text-sm">{hasLength ? 'check' : 'remove'}</span>
                    <span>At least 8 characters</span>
                  </div>
                  <div className={`flex items-center gap-1 font-label-sm text-label-sm ${hasUpper ? 'text-secondary' : 'text-outline'}`} id="req-upper">
                    <span className="material-symbols-outlined text-sm">{hasUpper ? 'check' : 'remove'}</span>
                    <span>1 Uppercase letter</span>
                  </div>
                  <div className={`flex items-center gap-1 font-label-sm text-label-sm ${hasNumber ? 'text-secondary' : 'text-outline'}`} id="req-num">
                    <span className="material-symbols-outlined text-sm">{hasNumber ? 'check' : 'remove'}</span>
                    <span>1 Numeric character</span>
                  </div>
                </div>
              </div>
              )}
              {/* STEP 2: Student Details */}
              {currentStep === 2 && (
              <div className="flex flex-col space-y-6" id="step-pane-2">
                <div className="flex items-center justify-between pb-4">
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Student Academic Profile</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Used to automatically match you with peers in your respective curriculum tracks.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-md text-label-md">Phase 2 of 3</span>
                </div>
                {/* Grade Level Pills Selector */}
                <div className="flex flex-col gap-3">
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" id="grade-label">
                    <span className="">Grade Level / Division</span>
                    <span className="text-error">*</span>
                  </span>
                  {/* role="group" tells screen readers that these buttons belong together.
                      tabIndex="-1" lets our code jump here if no grade is chosen. */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 focus:outline-none" id="gradePillContainer" aria-describedby="grade-error" aria-labelledby="grade-label" role="group" tabIndex="-1">
                    {gradeOptions.map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updateField('grade', value)}
                        className={
                          form.grade === value
                            ? 'grade-pill py-3 px-2 rounded-xl bg-primary-container text-on-primary font-label-md text-label-md transition-all text-center shadow-sm'
                            : 'grade-pill py-3 px-2 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-all text-center'
                        }
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <FieldError id="grade-error" message={errors.grade} />
                </div>
                {/* Section & Strand */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="strandInput">
                      <span className="">Section / Strand</span>
                      <span className="text-error">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline pointer-events-none text-xl">class</span>
                      <input className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low text-on-surface rounded-xl font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="strandInput" aria-describedby="strand-error" aria-invalid={Boolean(errors.strand)} placeholder="e.g. Section St. Jude or STEM Alpha" type="text" value={form.strand} onChange={(event) => updateField('strand', event.target.value)} />
                    </div>
                    <FieldError id="strand-error" message={errors.strand} />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Junior High specify section name; Senior High indicate Strand & Block.
                    </span>
                  </div>
                  {/* LRN Input */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="lrnInput">
                      <span className="">DepEd Learner Reference Number (LRN)</span>
                      <span className="text-error">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline pointer-events-none text-xl">badge</span>
                      <input className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low text-on-surface rounded-xl font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary tracking-widest font-mono transition-all" id="lrnInput" aria-describedby="lrn-error" aria-invalid={Boolean(errors.lrn)} maxLength="12" placeholder="12-digit permanent LRN" type="text" inputMode="numeric" value={form.lrn}
                        // keep digits only
                        onChange={(event) => updateField('lrn', event.target.value.replace(/[^0-9]/g, ''))} />
                    </div>
                    <FieldError id="lrn-error" message={errors.lrn} />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Located on your Form 137 / 138 or enrollment slip.</span>
                  </div>
                </div>
                {/* Privacy & Data Safety Notice (RA 10173) */}
                <div className="bg-surface-container-high rounded-xl p-5 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>encrypted</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-title-sm text-title-sm text-on-surface font-semibold">Protected Student Information</span>
                      <span className="bg-tertiary-container text-on-tertiary-container px-2 py-0.5 rounded-full font-label-sm text-label-sm">RA 10173 Compliant</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Your LRN and official contact details are strictly encrypted and only visible to authorized USPF PeerLink faculty coordinators. Peer mentors and students will only see your display name and academic strand.
                    </p>
                  </div>
                </div>
              </div>
              )}
              {/* STEP 3: Role Selection & Guardian Acknowledgement */}
              {currentStep === 3 && (
              <div className="flex flex-col space-y-6" id="step-pane-3">
                <div className="flex items-center justify-between pb-4">
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Choose Your Initial Role</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Decide how you'd like to participate today. You can always adapt your preferences later.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-md text-label-md">Phase 3 of 3</span>
                </div>
                {/* 3 Interactive Selectable Role Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="roleCardsContainer">
                  {/* Role 1: Tutee */}
                  <div className={roleCardClass('tutee')} id="role-card-tutee" onClick={() => updateField('role', 'tutee')}>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-12 h-12 rounded-xl bg-surface-container-highest text-primary-container flex items-center justify-center">
                          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                        </span>
                        {roleCheckIcon('tutee')}
                      </div>
                      <h3 className="font-title-md text-title-md text-on-surface font-bold mb-1">I need help (Tutee)</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                        Find peer mentors, schedule free library study sessions, and prepare for upcoming exams.
                      </p>
                    </div>
                    <div className="pt-3">
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary font-semibold">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {' '}Immediate Access
                      </span>
                    </div>
                  </div>
                  {/* Role 2: Tutor */}
                  <div className={roleCardClass('tutor')} id="role-card-tutor" onClick={() => updateField('role', 'tutor')}>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-12 h-12 rounded-xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center">
                          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </span>
                        {roleCheckIcon('tutor')}
                      </div>
                      <h3 className="font-title-md text-title-md text-on-surface font-bold mb-1">I want to tutor (Tutor)</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                        Share your academic strengths, help fellow students, and earn accredited service hours.
                      </p>
                    </div>
                    <div className="bg-surface-container-lowest p-2.5 rounded-lg">
                      <p className="font-label-sm text-label-sm text-on-surface-variant flex items-start gap-1">
                        <span className="material-symbols-outlined text-xs text-secondary-container shrink-0 mt-0.5">info</span>
                        <span className="">Requires coordinator approval before listing.</span>
                      </p>
                    </div>
                  </div>
                  {/* Role 3: Both (Pre-selected) */}
                  <div className={roleCardClass('both')} id="role-card-both" onClick={() => updateField('role', 'both')}>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center">
                          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>swap_horiz</span>
                        </span>
                        {roleCheckIcon('both')}
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-title-md text-title-md text-on-surface font-bold">Both (Hybrid)</h3>
                        <span className="font-label-sm text-label-sm bg-secondary-container text-on-secondary px-2 py-0.5 rounded-full">Recommended</span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                        Switch effortlessly between learning in subjects you find challenging and mentoring in your strongest courses.
                      </p>
                    </div>
                    <div className="pt-3">
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary font-semibold">
                        <span className="material-symbols-outlined text-sm">all_inclusive</span>
                        {' '}Full Flexibility
                      </span>
                    </div>
                  </div>
                </div>
                {/* Guardian & Safety Checkbox */}
                <div className="p-4 bg-surface-container-low rounded-xl flex flex-col gap-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input className="mt-1 w-5 h-5 rounded text-primary focus:ring-primary" id="guardianConsent" aria-describedby="guardianConsent-error" aria-invalid={Boolean(errors.guardianConsent)} type="checkbox" checked={form.guardianConsent} onChange={(event) => updateField('guardianConsent', event.target.checked)} />
                    <span className="font-body-sm text-body-sm text-on-surface">
                      I agree to the{' '}
                      <a className="text-primary font-semibold hover:underline" href="#">Terms of Service</a>
                      {' '}and{' '}
                      <a className="text-primary font-semibold hover:underline" href="#">Privacy Notice</a>
                      , and confirm that I have informed my parent or legal guardian regarding my participation in the USPF PeerLink Mentorship program.
                    </span>
                  </label>
                  <FieldError id="guardianConsent-error" message={errors.guardianConsent} />
                </div>
                {/* Coordinator notice */}
                <div className="p-3 bg-surface-container flex items-center gap-2.5 rounded-lg">
                  <span className="material-symbols-outlined text-primary text-xl">admin_panel_settings</span>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    <strong>Faculty or Coordinator account?</strong>
                    {' '}Faculty accounts are pre-issued by the USPF Admin office and cannot register publicly.
                  </p>
                </div>
              </div>
              )}
              {/* Action Navigation Footer */}
              <div className="mt-8 pt-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                <button className={`w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface-container-high hover:bg-surface-container text-primary font-title-sm text-title-sm font-semibold flex items-center justify-center gap-2 transition-all ${currentStep === 1 ? 'opacity-40 cursor-not-allowed' : ''}`} id="prevStepBtn" onClick={handlePrevStep} type="button">
                  <span className="material-symbols-outlined text-xl">arrow_back</span>
                  <span className="">Back</span>
                </button>
                <div className="w-full sm:w-auto flex items-center gap-3">
                  <button className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-title-sm text-title-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all" id="nextStepBtn" onClick={handleNextStep} type="button">
                    <span id="nextBtnLabel">{nextButtonText[currentStep].label}</span>
                    <span className="material-symbols-outlined text-xl" id="nextBtnIcon">{nextButtonText[currentStep].icon}</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Login Redirection Footer */}
            <div className="mt-6 text-center">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Already have a registered account?{' '}
                <Link className="text-primary font-semibold hover:underline ml-1" to="/login">Log in here</Link>
              </p>
            </div>
          </div>
          {/* SUCCESS ONBOARDING MODAL OVERLAY (Shown when signup finishes) */}
          {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/50 backdrop-blur-sm p-4" id="successModal">
            <div className="bg-surface-container-lowest max-w-lg w-full rounded-xl shadow-xl p-8 relative flex flex-col items-center text-center">
              {/* Confetti or Success Badge */}
              <div className="w-20 h-20 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-5 shadow-sm">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>celebration</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-surface-container text-primary font-label-md text-label-md mb-3">USPF Student Account Activated</span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Welcome to PeerLink, {firstName}!</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Your student profile has been created with {form.grade} status. You're ready to unlock peer learning on campus.
              </p>
              {/* Quick Action Cards inside modal */}
              <div className="w-full grid grid-cols-1 gap-3 mb-6 text-left">
                <div className="p-4 bg-surface-container-low hover:bg-surface-container rounded-xl flex items-center justify-between cursor-pointer transition-all" onClick={() => navigate('/find-tutors')}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">search</span>
                    </div>
                    <div>
                      <p className="font-title-sm text-title-sm text-on-surface font-semibold">Find a Peer Mentor</p>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">Browse available study sessions for General Physics</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline">chevron_right</span>
                </div>
                <div className="p-4 bg-surface-container-low hover:bg-surface-container rounded-xl flex items-center justify-between cursor-pointer transition-all" onClick={() => navigate('/become-a-tutor')}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined">description</span>
                    </div>
                    <div>
                      <p className="font-title-sm text-title-sm text-on-surface font-semibold">Complete Tutor Application</p>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">Submit subject proficiencies for faculty review</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline">chevron_right</span>
                </div>
              </div>
              <button className="w-full py-3.5 rounded-xl bg-primary-container text-on-primary font-title-sm text-title-sm font-semibold hover:bg-primary transition-all" onClick={() => navigate(form.role === 'tutor' ? '/tutor-dashboard' : '/find-tutors')} type="button">Enter PeerLink Dashboard</button>
            </div>
          </div>
          )}
        </div>
      </main>
    </div>
  );
}
