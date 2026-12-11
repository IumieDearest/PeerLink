// LoginPage - school-email login, with a 'Forgot password' panel.
// Route: /login
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/peerlink-logo.png';
import { useAuth } from '../auth/AuthContext.jsx';
import { apiRequest } from '../lib/api.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  // Form values (controlled inputs)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Screen state
  const [showPassword, setShowPassword] = useState(false); // eye button
  const [showForgotPanel, setShowForgotPanel] = useState(false); // login form vs. reset form
  const [resetSent, setResetSent] = useState(false); // green "Request Dispatched" box
  const [isLoggingIn, setIsLoggingIn] = useState(false); // spinner on the button
  const [formError, setFormError] = useState('');
  const [resetEmail, setResetEmail] = useState('');

  // Check the email domain while typing: 'empty', 'valid' or 'wrong'
  const cleanEmail = email.trim().toLowerCase();
  let emailStatus = 'empty';
  if (cleanEmail.endsWith('@uspf.edu.ph')) {
    emailStatus = 'valid';
  } else if (cleanEmail.includes('@')) {
    emailStatus = 'wrong';
  }

  // Runs when the Log In button is pressed
  async function handleLogin(event) {
    event.preventDefault(); // stop the browser from reloading the page
    if (emailStatus !== 'valid') return;

    setIsLoggingIn(true);
    setFormError('');
    try {
      const user = await signIn({ email: cleanEmail, password, rememberMe });
      if (user.role === 'coordinator') navigate('/coordinator', { replace: true });
      else if (user.tutorStatus === 'approved') navigate('/tutor-dashboard', { replace: true });
      else navigate('/find-tutors', { replace: true });
    } catch (error) {
      setFormError(error.message);
    } finally {
      setIsLoggingIn(false);
    }
  }

  // Runs when "Send Reset Instructions" is pressed
  async function handleForgotSubmit(event) {
    event.preventDefault();
    setFormError('');
    try {
      await apiRequest('/api/auth/forgot-password', {
        method: 'POST',
        auth: false,
        body: JSON.stringify({ email: resetEmail }),
      });
      setResetSent(true);
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex flex-col justify-center items-center">
      <main className="w-full max-w-7xl mx-auto px-gutter py-space-xl flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center py-space-sm md:py-space-md">
            {/* Ambient academic glow backdrops */}
            <div className="absolute -top-16 -left-16 w-80 h-80 bg-primary-fixed/40 rounded-full blur-3xl pointer-events-none -z-10"></div>
            <div className="absolute -bottom-16 -right-16 w-96 h-96 bg-secondary-fixed/45 rounded-full blur-3xl pointer-events-none -z-10"></div>
            {/* Institutional Top Anchor & Logo */}
            <header className="flex flex-col items-center text-center mb-space-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-md text-label-md mb-space-sm shadow-sm">
                <span className="material-symbols-outlined text-base">school</span>
                <span className="">USPF Basic Education Department • Cebu Campus</span>
              </div>
              {/* PeerLink Logo Container */}
              <div className="flex items-center justify-center p-2 rounded-xl">
                <img alt="PeerLink Official Logo" className="h-14 w-auto object-contain drop-shadow-sm" src={logo} />
              </div>
            </header>
            {/* Main Dual Panel Container */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden shadow-xl bg-surface-container-lowest">
              {/* Left Editorial & Educational Campus Visuals */}
              <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between p-space-xl bg-primary text-on-primary relative overflow-hidden">
                {/* Background subtle decorative shapes */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-container to-primary opacity-95 pointer-events-none"></div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none"></div>
                {/* Campus Brand & Accents */}
                <div className="relative z-10 flex flex-col gap-space-md">
                  <div className="flex items-center gap-2 text-primary-fixed font-label-lg text-label-lg uppercase tracking-wider">
                    <span className="material-symbols-outlined">auto_stories</span>
                    <span className="">Peer Mentoring Portal</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-primary font-bold leading-tight">Empowering students through guided peer collaboration.</h2>
                  <p className="font-body-md text-body-md text-primary-fixed-dim leading-relaxed">
                    Connect with verified Junior and Senior High School mentors across STEM, ABM, HUMSS, and Core Academics at USPF.
                  </p>
                </div>
                {/* Image Snapshot & Quote Card */}
                <div className="relative z-10 flex flex-col gap-space-md my-6">
                  <div className="relative rounded-lg overflow-hidden shadow-md h-44">
                    <img className="w-full h-full object-cover" data-alt="Young Filipino high school students in modern academic uniform collaborating together around a bright wooden library table with textbooks and laptops, warm natural sunlight through campus windows, high quality soft collegiate atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYpdQrAdlJHRzV0o8G9J3NbFlD-1bc7WH8CNIyeE6dQe00Ml87d9hd0LoTjWCo_R0bGxrQmi3rGXmbiMny11CR-8TgsrZ6vt3IehoCvIBFwUIUllHh_ze7NwHCuLRQt5jOgK0vJpSWLbpLGRE_p-_k0aZfP1CGTBiQiiMhsMgtvQA0I0EB3jk_ZHps1D93ov5dDdWlc3lyD2LbcNtKMzz2kEv3fIcBFiPEEw2LPtY" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
                    <span className="absolute bottom-3 left-3 text-on-primary font-label-sm text-label-sm bg-primary/70 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-xs">verified</span>
                      {' '}Faculty-Supervised Learning Pods
                    </span>
                  </div>
                  <blockquote className="bg-primary-container/80 p-space-md rounded-lg shadow-sm">
                    <p className="font-body-sm text-body-sm text-surface-bright italic">
                      “Learning from an upperclassman who solved the same physics problem last semester made all the difference.”
                    </p>
                    <footer className="mt-2 flex items-center justify-between text-primary-fixed text-label-sm font-label-sm">
                      <span className="">Grade 10 Peer Mentee</span>
                      <span className="text-secondary-fixed">Cebu, PH</span>
                    </footer>
                  </blockquote>
                </div>
                {/* Regulatory & Non-Commercial Safety Pledge */}
                <div className="relative z-10 flex items-start gap-3 bg-tertiary-container/80 p-3 rounded-lg text-on-tertiary">
                  <span className="material-symbols-outlined text-tertiary-fixed text-xl flex-shrink-0 mt-0.5">verified_user</span>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm font-semibold text-tertiary-fixed">Strictly Non-Commercial</span>
                    <span className="font-label-sm text-label-sm text-primary-fixed-dim">
                      Zero fees, zero paid tutoring. A cooperative educational platform supervised by faculty coordinators.
                    </span>
                  </div>
                </div>
              </aside>
              {/* Right Form & Role Navigation */}
              <section className="lg:col-span-7 p-space-lg sm:p-space-xl flex flex-col justify-center bg-surface-container-lowest">
                {/* Standard Login Panel */}
                {!showForgotPanel && (
                <div className="w-full flex flex-col" id="loginSection">
                  <header className="mb-space-lg">
                    <h1 className="font-headline-lg text-headline-lg text-on-surface font-extrabold tracking-tight">Welcome back</h1>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">Log in to your PeerLink account to continue learning</p>
                  </header>
                  <form className="flex flex-col gap-space-md" id="authLoginForm" onSubmit={handleLogin}>
                    {formError && <p className="rounded-xl bg-error-container p-space-sm font-body-sm text-on-error-container" role="alert">{formError}</p>}
                    {/* School Email Input Group */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="schoolEmail">
                          <span className="material-symbols-outlined text-primary text-base">alternate_email</span>
                          <span className="">Institutional School Email</span>
                        </label>
                        <span className="font-label-sm text-label-sm text-primary font-medium px-2 py-0.5 rounded-full bg-surface-container-high">@uspf.edu.ph</span>
                      </div>
                      <div className="relative flex items-center">
                        <input className="w-full px-4 py-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline outline-none transition-all duration-200 focus:bg-surface-container-lowest focus:shadow-md pr-11" id="schoolEmail" name="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="e.g. mika.santos@uspf.edu.ph" required type="email" />
                        {/* Icon on the right: check = good domain, error = wrong domain */}
                        <div className="absolute right-3.5 flex items-center justify-center text-outline" id="emailStatusIcon">
                          {emailStatus === 'valid' && <span className="material-symbols-outlined text-tertiary text-xl">check_circle</span>}
                          {emailStatus === 'wrong' && <span className="material-symbols-outlined text-error text-xl">error</span>}
                          {emailStatus === 'empty' && <span className="material-symbols-outlined text-xl">domain</span>}
                        </div>
                      </div>
                      {/* Hint text under the email box changes with emailStatus */}
                      <p className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1" id="emailHint">
                        {emailStatus === 'valid' && (
                          <>
                            <span className="material-symbols-outlined text-xs text-tertiary">check</span> Official USPF email domain detected.
                          </>
                        )}
                        {emailStatus === 'wrong' && (
                          <>
                            <span className="material-symbols-outlined text-xs text-error">warning</span> Must use your university @uspf.edu.ph account.
                          </>
                        )}
                        {emailStatus === 'empty' && (
                          <>
                            <span className="material-symbols-outlined text-xs">info</span> Please use your official USPF Basic Ed portal Google credentials.
                          </>
                        )}
                      </p>
                    </div>
                    {/* Password Input Group */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5" htmlFor="userPassword">
                          <span className="material-symbols-outlined text-primary text-base">lock</span>
                          <span className="">Password</span>
                        </label>
                      </div>
                      <div className="relative flex items-center">
                        <input className="w-full px-4 py-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline outline-none transition-all duration-200 focus:bg-surface-container-lowest focus:shadow-md pr-12" id="userPassword" name="password" placeholder="Enter your password" required type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} />
                        <button aria-label="Toggle password visibility" className="absolute right-2.5 w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors" id="togglePasswordBtn" onClick={() => setShowPassword(!showPassword)} type="button">
                          <span className="material-symbols-outlined text-xl" id="eyeIcon">{showPassword ? 'visibility_off' : 'visibility'}</span>
                        </button>
                      </div>
                    </div>
                    {/* Remember Me & Forgot Password Modal Toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <input className="w-4 h-4 rounded text-primary bg-surface-container-low accent-primary cursor-pointer" id="rememberMe" name="rememberMe" type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
                        <span className="font-body-sm text-body-sm text-on-surface">Remember me on this browser</span>
                      </label>
                      <button className="font-label-lg text-label-lg text-primary hover:text-primary-container font-semibold transition-colors underline-offset-4 hover:underline" onClick={() => setShowForgotPanel(true)} type="button">Forgot password?</button>
                    </div>
                    {/* Submit Primary CTA */}
                    <div className="pt-2">
                      <button className="w-full py-3.5 px-6 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold shadow-md hover:shadow-lg hover:bg-primary-container active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer" id="submitLoginBtn" type="submit" disabled={isLoggingIn}>
                        <span id="btnLabel">{isLoggingIn ? 'Verifying credentials...' : 'Log In to PeerLink'}</span>
                        {isLoggingIn ? (
                          <span className="material-symbols-outlined animate-spin text-xl" id="btnSpinner">progress_activity</span>
                        ) : (
                          <span className="material-symbols-outlined text-xl" id="btnIcon">login</span>
                        )}
                      </button>
                    </div>
                  </form>
                  {/* Alternative Links */}
                  <footer className="mt-space-md flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 bg-surface-container-low/50 px-4 py-3 rounded-xl">
                    <div className="flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span className="">New to PeerLink?</span>
                      <Link className="font-label-lg text-label-lg text-primary font-bold hover:underline" to="/signup">Sign up</Link>
                    </div>
                    <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface flex items-center gap-1 transition-colors" to="/">
                      <span className="material-symbols-outlined text-base">arrow_back</span>
                      <span className="">Back to Home</span>
                    </Link>
                  </footer>
                </div>
                )}
                {/* Interactive Forgot Password Panel (only shown after clicking "Forgot password?") */}
                {showForgotPanel && (
                <div className="w-full flex flex-col" id="forgotPasswordSection">
                  <div className="flex items-center gap-2 mb-space-sm text-primary">
                    <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-surface-container-high transition-colors" onClick={() => setShowForgotPanel(false)} type="button">
                      <span className="material-symbols-outlined text-xl">arrow_back</span>
                    </button>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold text-on-surface-variant">Student Credential Recovery</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Reset Portal Access</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1 mb-space-md">
                    Enter your registered USPF school email address. We will verify your identity with the Basic Education Coordinator desk and dispatch a secure reset key.
                  </p>
                  <form className="flex flex-col gap-space-md" id="forgotForm" onSubmit={handleForgotSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-lg text-label-lg text-on-surface font-semibold" htmlFor="resetEmail">School Email (@uspf.edu.ph)</label>
                      <input className="w-full px-4 py-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:shadow-md" id="resetEmail" placeholder="e.g. yourname@uspf.edu.ph" required type="email" value={resetEmail} onChange={(event) => setResetEmail(event.target.value)} />
                    </div>
                    <div className="bg-surface-container p-space-sm rounded-lg flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-secondary text-xl flex-shrink-0 mt-0.5">help_outline</span>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Need immediate in-person assistance? Contact the{' '}
                        <strong className="text-on-surface">JHS/SHS Guidance & Faculty Coordinator Office</strong>
                        , 2nd Floor Admin Wing, Cebu Campus.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      <button className="flex-1 py-3.5 px-4 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold shadow-md hover:bg-primary-container transition-all text-center" type="submit">Send Reset Instructions</button>
                      <button className="py-3.5 px-5 rounded-xl bg-surface-container-high text-on-surface font-label-lg text-label-lg font-semibold hover:bg-surface-dim transition-colors" onClick={() => setShowForgotPanel(false)} type="button">Cancel</button>
                    </div>
                  </form>
                  {formError && <p className="mt-space-sm rounded-xl bg-error-container p-space-sm font-body-sm text-on-error-container" role="alert">{formError}</p>}
                  {resetSent && (
                  <div className="mt-space-md p-4 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-start gap-3" id="forgotSuccessNotice">
                    <span className="material-symbols-outlined text-xl flex-shrink-0 mt-0.5">check_circle</span>
                    <div className="flex flex-col">
                      <span className="font-label-lg text-label-lg font-bold">Request Dispatched</span>
                      <span className="font-body-sm text-body-sm">
                        A verification token has been routed to your school inbox. Check both Primary and Institutional updates.
                      </span>
                    </div>
                  </div>
                )}
                </div>
                )}
                {/* Role Destination Visual Routing Indicators */}
                <div className="mt-space-lg pt-space-md">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-on-surface-variant">Role-Based Portals After Login</span>
                    <span className="font-label-sm text-label-sm text-primary font-semibold">Automatic Routing</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {/* Tutee Badge Card */}
                    <div className="p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors flex flex-col gap-1.5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">local_library</span>
                          {' '}Tutees
                        </span>
                        <span className="material-symbols-outlined text-on-surface-variant text-base">arrow_forward</span>
                      </div>
                      <span className="font-title-sm text-title-sm text-on-surface font-bold">Discovery & Bookings</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Access vetted subject mentors</span>
                    </div>
                    {/* Tutor Badge Card */}
                    <div className="p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors flex flex-col gap-1.5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">star</span>
                          {' '}Tutors
                        </span>
                        <span className="material-symbols-outlined text-on-surface-variant text-base">arrow_forward</span>
                      </div>
                      <span className="font-title-sm text-title-sm text-on-surface font-bold">Schedule & Requests</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Manage slots & earn service hours</span>
                    </div>
                    {/* Faculty Badge Card */}
                    <div className="p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors flex flex-col gap-1.5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">shield</span>
                          {' '}Faculty
                        </span>
                        <span className="material-symbols-outlined text-on-surface-variant text-base">arrow_forward</span>
                      </div>
                      <span className="font-title-sm text-title-sm text-on-surface font-bold">Coordinator Center</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Match oversight & analytics</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            {/* Security & Data Protection Compliance Badge */}
            <aside className="w-full max-w-4xl mt-space-md px-4 py-3 rounded-xl bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-lg">gavel</span>
                </div>
                <div className="flex flex-col">
                  <p className="font-label-sm text-label-sm text-on-surface font-bold flex items-center gap-1.5 justify-center sm:justify-start">
                    <span className="">Republic Act 10173 (Data Privacy Act of 2012) Compliant</span>
                    <span className="text-tertiary font-normal">• Official USPF Basic Ed Portal</span>
                  </p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Student academic records and peer session logs are strictly protected and never shared with third parties.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="inline-flex items-center gap-1 text-on-tertiary-container bg-tertiary-container/20 px-2.5 py-1 rounded-full font-label-sm text-label-sm font-semibold">
                  <span className="material-symbols-outlined text-xs">lock</span>
                  {' '}256-bit Encrypted
                </span>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
