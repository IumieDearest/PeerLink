// HomePage - the public landing page (Home / About / How It Works / FAQ).
// Route: /
import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';

// Questions and answers for the FAQ section.
// (Later you could load these from the backend instead.)
const faqItems = [
  {
    question: 'Is PeerLink really free?',
    answer:
      'Yes, 100%. PeerLink is strictly non-commercial and institutional. No student or parent is ever asked for payments, fees, or monetary tips. It is fully sponsored by the University of Southern Philippines Foundation Basic Education Department to nurture academic excellence.',
  },
  {
    question: 'Who can be a peer tutor?',
    answer:
      'Any currently enrolled USPF Junior High (Grades 7–10) or Senior High (Grades 11–12) student in good academic standing (at least an 85 general average in the selected subject) who receives an official endorsement from their subject teacher or department head.',
  },
  {
    question: 'Do I need to be a tutor to join?',
    answer:
      'Not at all! You can sign up exclusively as a tutee seeking assistance in subjects you find challenging. Many students also choose dual roles—for instance, tutoring in English while receiving guidance in Mathematics.',
  },
  {
    question: 'Where and when do tutoring sessions happen?',
    answer:
      'All mentoring sessions are conducted face-to-face in designated safe zones on the USPF campus, primarily the Learning Resource Center (LRC), the JHS/SHS Library, and designated study gazebos during school hours (7:30 AM to 5:00 PM).',
  },
  {
    question: 'Who can see my personal information and grades?',
    answer:
      'Only designated USPF faculty coordinators have access to your personal details, LRN, and grade data. Tutors only see your registered first name, grade level, and the specific topics you have requested assistance with.',
  },
];

export default function HomePage() {
  // Which FAQ item is open (0 = the first one, null = all closed)
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-20 max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md min-w-0">
            <img alt="PeerLink Logo" className="h-10 w-auto object-contain" src={logoIcon} />
            <div className="flex flex-col">
              <span className="font-title-sm text-title-sm text-primary tracking-tight font-bold leading-none">PeerLink</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant font-medium mt-space-xs truncate hidden sm:inline">USPF Basic Education Department (JHS & SHS Cebu)</span>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-space-lg" data-active-classes="text-primary font-title-sm">
            <Link aria-current="page" className="transition-colors text-primary font-title-sm" data-path="home" to="/">Home</Link>
            <Link className="font-title-sm text-title-sm text-on-surface-variant hover:text-primary transition-colors" data-path="about-peerlink" to="/#about">About PeerLink</Link>
            <Link className="font-title-sm text-title-sm text-on-surface-variant hover:text-primary transition-colors" data-path="how-it-works" to="/#how-it-works">How It Works</Link>
            <Link className="font-title-sm text-title-sm text-on-surface-variant hover:text-primary transition-colors" data-path="faq" to="/#faq">FAQ</Link>
            <Link className="font-title-sm text-title-sm text-on-surface-variant hover:text-primary transition-colors" data-path="safety-&-privacy" to="/#safety">Safety & Privacy</Link>
          </nav>
          <div className="flex items-center gap-space-sm">
            <Link className="hidden sm:inline-flex items-center justify-center px-space-md py-space-sm rounded-xl font-label-lg text-label-lg text-primary bg-surface-container-low hover:bg-surface-container-high transition-colors" data-path="log-in" to="/login">Log In</Link>
            <Link className="inline-flex items-center justify-center px-space-md py-space-sm rounded-xl font-label-lg text-label-lg text-on-primary bg-primary hover:bg-primary-container transition-colors shadow-sm" data-path="sign-up" to="/signup">Sign Up</Link>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-space-xs">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full pt-20 bg-surface min-h-[calc(100vh-20rem)]">
        <div className="flex flex-col w-full">
          {/* Top Highlight Banner / Institutional Anchor */}
          <section className="w-full bg-surface-container-low px-gutter py-space-sm border-none">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container">
                  <span className="material-symbols-outlined text-[16px]">school</span>
                </span>
                <span className="font-label-md text-label-md text-on-surface">
                  USPF Basic Education Department • Junior & Senior High School (Cebu Campus)
                </span>
              </div>
              <div className="flex items-center gap-space-md">
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-tertiary-container text-[16px]">verified_user</span>
                  {' '}DepEd Child Protection Compliant
                </span>
                <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="hidden sm:inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-[16px]">gavel</span>
                  {' '}RA 10173 Protected
                </span>
              </div>
            </div>
          </section>
          {/* Hero Section */}
          <section className="relative w-full overflow-hidden px-gutter py-space-xl lg:py-24">
            {/* Subtle Ambient Bacgkround Nodes */}
            <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none -z-10"></div>
            <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none -z-10"></div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
              {/* Left Column: Copy & Actions */}
              <div className="lg:col-span-7 flex flex-col gap-space-lg">
                <div className="inline-flex items-center gap-space-xs self-start px-space-md py-1.5 rounded-full bg-surface-container-high text-primary">
                  <span className="material-symbols-outlined text-[18px]">handshake</span>
                  <span className="font-label-md text-label-md uppercase tracking-wider">Official Peer Learning Network</span>
                </div>
                <div className="flex flex-col gap-space-sm">
                  <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-extrabold max-w-2xl">
                    Learn better together with peer tutors at{' '}
                    <span className="text-secondary">USPF</span>
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                    Free, certified peer academic assistance for Junior and Senior High School students across Cebu Campus. No judgment, zero fees, pure peer empowerment.
                  </p>
                </div>
                {/* Call to Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md pt-space-xs">
                  <Link className="inline-flex items-center justify-center gap-space-xs px-6 py-3.5 rounded-xl font-label-lg text-label-lg text-on-primary bg-primary hover:bg-primary-container shadow-md transition-all active:scale-95" data-path="sign-up" to="/signup">
                    <span className="">Get Started</span>
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </Link>
                  <a className="inline-flex items-center justify-center gap-space-xs px-6 py-3.5 rounded-xl font-label-lg text-label-lg text-primary bg-surface-container hover:bg-surface-container-high transition-colors" href="#how-it-works">
                    <span className="material-symbols-outlined text-[20px]">info</span>
                    <span className="">Learn How It Works</span>
                  </a>
                </div>
                {/* Quiet Caption Link */}
                <div className="flex items-center gap-2 pt-space-xs">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Already have an account?</span>
                  <Link className="font-title-sm text-title-sm text-primary underline underline-offset-4 hover:text-primary-container font-semibold transition-colors" data-path="log-in" to="/login">Log in here</Link>
                </div>
                {/* Institutional Value Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-md">
                  <div className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container-low shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[22px]">save_as</span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-sm text-title-sm text-on-surface font-bold leading-tight">100% Free</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant truncate">School-Sponsored</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container-low shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                      <span className="material-symbols-outlined text-[22px]">verified</span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-sm text-title-sm text-on-surface font-bold leading-tight">Verified Tutors</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant truncate">JHS & SHS Mentors</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container-low shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-tertiary shrink-0">
                      <span className="material-symbols-outlined text-[22px]">lock</span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-sm text-title-sm text-on-surface font-bold leading-tight">RA 10173</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant truncate">Strict Data Safety</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Column: Interactive Mock Illustration Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative bg-surface-container-lowest p-space-lg rounded-2xl shadow-xl flex flex-col gap-space-md">
                  {/* Card Header & Badge */}
                  <div className="flex items-center justify-between pb-space-sm">
                    <div className="flex items-center gap-space-sm">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary">
                        <span className="material-symbols-outlined text-[22px]">hub</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold">LRC Match Center</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">USPF Lahug / Mabolo Campus</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">Active Hub</span>
                  </div>
                  {/* Simulated Live Mentorship Card */}
                  <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">Grade 11 • STEM Track</span>
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-tertiary font-medium">
                        <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                        {' '}Confirmed Match
                      </span>
                    </div>
                    <div className="flex items-center gap-space-md mt-1">
                      <img className="w-12 h-12 rounded-full object-cover shadow-sm" data-alt="Close up portrait photograph of a cheerful Cebuano high school student wearing a clean academic uniform in a modern library setting with soft natural illumination" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5oJp2GRALcJ8VySHZGogDrHyWFafbHX4BDJ0sdsnqAWz16MUUgBiYtHC_cyLziaqsuuoY9ngmfm6fXo4EUxjZYPKbpmAswhWFR_krhsiQAx08LTQZ_n7VA4MbxyGUJQ-RMg1m2yB2R-QR8orJMXO4KyMCLyareQkZAsHA99OIGLfkv-8HkfHC3DbCdrWge9DqewqfcHepJYWMWIQnqaQnopKVGchQkwbPL9xsWYI" />
                      <div className="flex flex-col min-w-0">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold truncate">Samantha Joy V.</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">Peer Tutor • Pre-Calculus & Chemistry</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-space-xs text-on-surface-variant font-label-sm text-label-sm">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        {' '}USPF LRC Rm 204
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {' '}Today, 3:30 PM
                      </span>
                    </div>
                  </div>
                  {/* Secondary Active Tutee Node */}
                  <div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">Grade 9 • JHS Core</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Session #4 of Quarter</span>
                    </div>
                    <div className="flex items-center gap-space-md mt-1">
                      <img className="w-12 h-12 rounded-full object-cover shadow-sm" data-alt="Portrait photograph of an enthusiastic young Filipino high school student studying mathematics textbook with friendly confident smile in school campus classroom" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG4lKCJnW6yN0nihAOPf72I8T6eqn7co82ZrhiyNpn4vm6csgY5cC6WiFJ4wJIkLJFcDV3C07ARHjNLs7TFX7nyNRSACBrehmDGmk_zjVe7SBdca2e8-jX9RWAOojBdZdh0xHv9oiA05I8e0OKD8eBEwCfJXoEPHiceN6PU_g2VCsSkQt38ywy8T1BitrqWFHLMv3t1hHTmhAKuEZwt5UF5v_w2xmCxwHcq04uC7c" />
                      <div className="flex flex-col min-w-0">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold truncate">Marcus Dave C.</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">Tutee • Quadratic Functions & Physics</span>
                      </div>
                    </div>
                    {/* Progress Metric Visualizer */}
                    <div className="mt-space-xs flex flex-col gap-1">
                      <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                        <span className="">Quarter 2 Learning Goal</span>
                        <span className="font-semibold text-primary">85% Complete</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                  </div>
                  {/* Interactive Micro Stamp */}
                  <div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-high/60">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary text-[20px]">format_image_left</span>
                      <span className="font-label-sm text-label-sm text-on-surface font-semibold">Faculty Verified Safe Session</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Logged via LRC Kiosk</span>
                  </div>
                </div>
                {/* Overlapping Metric Tag */}
                <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-surface-container-lowest p-space-md rounded-xl shadow-lg items-center gap-space-md max-w-xs">
                  <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                    <span className="material-symbols-outlined text-[24px]">workspace_premium</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-headline-sm text-primary font-bold">1,240+ Hrs</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Documented peer study hours logged across USPF Basic Ed.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* About PeerLink Section */}
          <section className="w-full bg-surface-container-lowest px-gutter py-space-xl" id="about">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
              {/* Section Header */}
              <div className="flex flex-col max-w-3xl gap-space-xs">
                <div className="flex items-center gap-2 text-primary font-label-md text-label-md uppercase tracking-wider font-semibold">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  <span className="">About USPF PeerLink</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  A dedicated sanctuary for collaborative learning and mutual student growth.
                </h2>
              </div>
              {/* Core Narrative Card Mosaic */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                <div className="bg-surface-container-low p-space-lg rounded-2xl flex flex-col justify-between gap-space-md shadow-sm">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[26px]">school</span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Official Campus Platform</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      PeerLink is the official peer tutoring platform for USPF Basic Education (JHS & SHS), bridging students who seek academic reinforcement with accomplished fellow schoolmates.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary font-semibold flex items-center gap-1">
                    Certified Curriculum Aligned{' '}
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </span>
                </div>
                <div className="bg-surface-container-low p-space-lg rounded-2xl flex flex-col justify-between gap-space-md shadow-sm">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                      <span className="material-symbols-outlined text-[26px]">library_books</span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Safe LRC Environments</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Every peer mentoring session is physically rooted inside verified and supervised spaces, including the USPF Learning Resource Center (LRC), Science Laboratories, and campus reading rooms.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold flex items-center gap-1">
                    Supervised Campus Locations{' '}
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </span>
                </div>
                <div className="bg-surface-container-low p-space-lg rounded-2xl flex flex-col justify-between gap-space-md shadow-sm">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-tertiary">
                      <span className="material-symbols-outlined text-[26px]">supervisor_account</span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Faculty-Supervised & Free</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      The service remains 100% free with strictly zero monetary transactions, constantly monitored by licensed USPF faculty coordinators and academic department chairs.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-tertiary font-semibold flex items-center gap-1">
                    DepEd Ethical Safeguards{' '}
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </span>
                </div>
              </div>
              {/* Photographic Collage Strip */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md pt-space-sm">
                <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden shadow-md">
                  <img className="w-full h-full object-cover" data-alt="Wide shot of the modern and spacious University of Southern Philippines Foundation library reading center showing students collaborating at wooden desks with laptops and study materials in sunlit architectural setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzy6LxX2brrNrkyKRYByJ5mWYXk5SQOscRjXvPEDFVRzHnGdihuGPHY7aBRiLpeDHOhpCHUZ7gHUuqeBVnh3VHfqCxf25LD71jU1S95isV6HzYSLdY5UC6BA13nZFmhkvF_mdFC5O3tL8o2465PJoSCZPSkiYSee2WS0lQefU91APTfDq-ZdrQtjoYmlBXv8WG5z7qwHvX52ATW7xI6-bnxuiUZj2OYyqEyO99stc" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent flex items-end p-space-md">
                    <span className="font-title-sm text-title-sm text-on-primary font-bold">USPF Learning Resource Center (LRC) Main Hall</span>
                  </div>
                </div>
                <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden shadow-md">
                  <img className="w-full h-full object-cover" data-alt="Group of four Filipino senior high school students in school uniforms smiling together over notebook pages in school library study room with bright modern interior background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgTbguxuzp2B7KKqNkBvnaKjQdGnyO8rCq5Poi3zxWbHB_Ira857n6i7afsaLhs0UzO46krKSen7evK9GGvaRLXytwFIcZBNheaKsfXM1BAyOveqd0vf1_RbR5pcwydIaTm2VrtOc_4Lnv4LIWTk4Hhj6UkZwuiB-dPKYHf_c3scMrDXhRVwYGRQ6z9gi2Gu0UsP0z5vCw81jQkkCcET1l4ymBVn5qXXVNZg_7aqE" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent flex items-end p-space-md">
                    <span className="font-title-sm text-title-sm text-on-primary font-bold">Peer Support That Elevates Everyone</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* How It Works Section */}
          <section className="w-full bg-surface px-gutter py-space-xl" id="how-it-works">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
              {/* Section Heading */}
              <div className="text-center flex flex-col items-center gap-space-xs max-w-2xl mx-auto">
                <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Simple 3-Step Journey</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">How PeerLink Works</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Connecting you with supportive classmates in three straightforward, structured steps built around your school schedule.
                </p>
              </div>
              {/* 3 Steps Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg relative">
                {/* Step 1 Card */}
                <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-md flex flex-col gap-space-md relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold">01</div>
                    <span className="material-symbols-outlined text-outline-variant text-[28px]">app_registration</span>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Sign Up & Pick Your Role</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Register using your official USPF student credentials. Choose to be a{' '}
                      <strong>Tutee</strong>
                      {' '}seeking subject clarity, a{' '}
                      <strong>Tutor</strong>
                      {' '}eager to mentor, or both simultaneously.
                    </p>
                  </div>
                  <div className="mt-auto pt-space-sm flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]">badge</span>
                    <span className="">Single USPF Single Sign-On</span>
                  </div>
                </div>
                {/* Step 2 Card */}
                <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-md flex flex-col gap-space-md relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-headline-sm text-headline-sm font-bold">02</div>
                    <span className="material-symbols-outlined text-outline-variant text-[28px]">person_search</span>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Find a Tutor or Apply</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Browse subjects across JHS & SHS strands (Math, Science, English, Accounting). Interested tutors submit an endorsement from their subject teacher.
                    </p>
                  </div>
                  <div className="mt-auto pt-space-sm flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                    <span className="">Teacher-endorsed qualifications</span>
                  </div>
                </div>
                {/* Step 3 Card */}
                <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-md flex flex-col gap-space-md relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-highest text-tertiary flex items-center justify-center font-headline-sm text-headline-sm font-bold">03</div>
                    <span className="material-symbols-outlined text-outline-variant text-[28px]">calendar_today</span>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Book, Meet & Share Feedback</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Schedule convenient face-to-face sessions in designated safe campus spots like the LRC. Rate sessions afterward to log authenticated peer hours.
                    </p>
                  </div>
                  <div className="mt-auto pt-space-sm flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-tertiary text-[18px]">military_tech</span>
                    <span className="">Official volunteer hour certificates</span>
                  </div>
                </div>
              </div>
              {/* Reassurance Banner */}
              <div className="bg-surface-container-high/60 rounded-2xl p-space-md sm:p-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-sm">
                <div className="flex items-center gap-space-md">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary shrink-0">
                    <span className="material-symbols-outlined text-[24px]">policy</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title-sm text-title-sm text-on-surface font-bold">Quality & Safety Assurance</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Every tutor application is individually reviewed and formally approved by a USPF faculty coordinator before appearing in search results.
                    </p>
                  </div>
                </div>
                <a className="shrink-0 inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container font-semibold transition-colors" href="#safety">
                  <span className="">Read safety standards</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </section>
          {/* Role Benefits Section */}
          <section className="w-full bg-surface-container-low px-gutter py-space-xl">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col max-w-2xl gap-space-xs">
                <span className="font-label-md text-label-md uppercase tracking-wider text-secondary font-bold">Tailored Experience</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Built for Every Member of USPF</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Whether you seek help, wish to teach, or oversee student development, PeerLink serves your academic mission.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                {/* Tutee Benefit Card */}
                <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-md flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md font-semibold inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">school</span>
                        {' '}Tutees
                      </span>
                      <span className="material-symbols-outlined text-outline text-[24px]">psychology</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Study Without Pressure</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Ask questions without hesitation, prepare comfortably for quarterly exams, and study at your own pace alongside a patient, relatable classmate who understands your lessons.
                    </p>
                    <ul className="flex flex-col gap-space-xs pt-space-xs text-on-surface-variant font-body-sm text-body-sm">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
                        <span className="">Zero grading pressure or embarrassment</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
                        <span className="">Targeted help on tricky exam topics</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
                        <span className="">Flexible scheduling around study periods</span>
                      </li>
                    </ul>
                  </div>
                  <Link className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-surface-container text-primary font-label-lg text-label-lg font-semibold hover:bg-surface-container-high transition-colors" data-path="sign-up" to="/signup">Sign up as Tutee</Link>
                </div>
                {/* Tutor Benefit Card */}
                <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-md flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-semibold inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">star</span>
                        {' '}Tutors
                      </span>
                      <span className="material-symbols-outlined text-outline text-[24px]">workspace_premium</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Sharpen Skills & Earn Service</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Reinforce your subject mastery, earn accredited DepEd volunteer service hours, and boost your co-curricular leadership credentials for college applications.
                    </p>
                    <ul className="flex flex-col gap-space-xs pt-space-xs text-on-surface-variant font-body-sm text-body-sm">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                        <span className="">Verified DepEd volunteer service certificates</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                        <span className="">Deepened retention through active teaching</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                        <span className="">Leadership recognition in campus ceremonies</span>
                      </li>
                    </ul>
                  </div>
                  <Link className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg font-semibold hover:bg-secondary-fixed-dim transition-colors" data-path="sign-up" to="/become-a-tutor">Apply as Peer Tutor</Link>
                </div>
                {/* Faculty Coordinator Card */}
                <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-md flex flex-col justify-between gap-space-lg">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest text-tertiary font-label-md text-label-md font-semibold inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">shield_person</span>
                        {' '}Coordinators
                      </span>
                      <span className="material-symbols-outlined text-outline text-[24px]">monitoring</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Real-Time Academic Oversight</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Oversee child protection protocols, review teacher endorsements, and monitor overall academic progress trends across JHS and SHS grade levels in real time.
                    </p>
                    <ul className="flex flex-col gap-space-xs pt-space-xs text-on-surface-variant font-body-sm text-body-sm">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-tertiary text-[18px]">check_circle</span>
                        <span className="">Full oversight of student session logs</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-tertiary text-[18px]">check_circle</span>
                        <span className="">One-click tutor application review & verification</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-tertiary text-[18px]">check_circle</span>
                        <span className="">Direct compliance with DepEd safety orders</span>
                      </li>
                    </ul>
                  </div>
                  <Link className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-surface-container text-on-surface font-label-lg text-label-lg font-semibold hover:bg-surface-container-high transition-colors" data-path="log-in" to="/coordinator">Coordinator Portal</Link>
                </div>
              </div>
            </div>
          </section>
          {/* Safety & Privacy Section (RA 10173 & DepEd Child Protection) */}
          <section className="w-full bg-surface px-gutter py-space-xl" id="safety">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="bg-gradient-to-br from-primary via-primary-container to-primary text-on-primary rounded-3xl p-space-lg lg:p-space-xl shadow-xl relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary/20 blur-3xl pointer-events-none"></div>
                <div className="relative z-10 flex flex-col gap-space-lg">
                  <div className="flex flex-col max-w-3xl gap-space-xs">
                    <span className="px-3 py-1 rounded-full bg-white/10 text-primary-fixed self-start font-label-sm text-label-sm uppercase tracking-wider font-semibold">Institutional Compliance & Student Safety</span>
                    <h2 className="font-headline-lg text-headline-lg text-on-primary font-bold">Your safety and privacy are non-negotiable.</h2>
                    <p className="font-body-lg text-body-lg text-primary-fixed">
                      PeerLink strictly complies with Republic Act 10173 (Philippine Data Privacy Act of 2012) and the DepEd Child Protection Policy (DepEd Order No. 40, s. 2012).
                    </p>
                  </div>
                  {/* Feature Columns */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
                    <div className="p-space-md rounded-2xl bg-white/10 backdrop-blur-md flex flex-col gap-space-xs">
                      <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center text-primary-fixed">
                        <span className="material-symbols-outlined text-[22px]">domain_verification</span>
                      </div>
                      <h3 className="font-title-sm text-title-sm text-on-primary font-bold">USPF-Restricted Access</h3>
                      <p className="font-body-sm text-body-sm text-primary-fixed">
                        Exclusively accessible by verified Basic Education Department students and faculty. No outside or unverified accounts are ever permitted onto the network.
                      </p>
                    </div>
                    <div className="p-space-md rounded-2xl bg-white/10 backdrop-blur-md flex flex-col gap-space-xs">
                      <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center text-primary-fixed">
                        <span className="material-symbols-outlined text-[22px]">enhanced_encryption</span>
                      </div>
                      <h3 className="font-title-sm text-title-sm text-on-primary font-bold">Confidential Student Records</h3>
                      <p className="font-body-sm text-body-sm text-primary-fixed">
                        Learner Reference Numbers (LRN), contact numbers, and grades are strictly restricted to the faculty coordinator and never visible to student peers.
                      </p>
                    </div>
                    <div className="p-space-md rounded-2xl bg-white/10 backdrop-blur-md flex flex-col gap-space-xs">
                      <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center text-primary-fixed">
                        <span className="material-symbols-outlined text-[22px]">security</span>
                      </div>
                      <h3 className="font-title-sm text-title-sm text-on-primary font-bold">Monitored Physical Venues</h3>
                      <p className="font-body-sm text-body-sm text-primary-fixed">
                        All face-to-face sessions take place exclusively in supervised on-campus venues (LRC, Library, SciLab) before curfew hours, preventing off-campus liabilities.
                      </p>
                    </div>
                  </div>
                  {/* Legal & Privacy Notice Bar */}
                  <div className="pt-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm text-primary-fixed font-label-md text-label-md border-t border-white/10">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-[18px]">verified</span>
                      <span className="">USPF Data Protection Officer (DPO) Regulated System</span>
                    </div>
                    <Link className="text-on-primary underline underline-offset-4 hover:text-secondary-fixed transition-colors font-semibold" to="/safety">Read comprehensive safety guidelines →</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* FAQ Accordion Section */}
          <section className="w-full bg-surface-container-lowest px-gutter py-space-xl" id="faq">
            <div className="max-w-4xl mx-auto flex flex-col gap-space-xl">
              {/* Section Heading */}
              <div className="text-center flex flex-col items-center gap-space-xs">
                <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Clear Answers</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Frequently Asked Questions</h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                  Everything junior and senior high school students need to know before joining.
                </p>
              </div>
              {/* FAQ Items Container - built from the faqItems list at the top of this file */}
              <div className="flex flex-col gap-space-sm" id="faq-accordion-group">
                {faqItems.map((item, index) => {
                  // Only one answer is open at a time
                  const isOpen = openFaq === index;
                  return (
                    <div key={item.question} className="rounded-xl bg-surface-container-low transition-all">
                      <button
                        aria-expanded={isOpen}
                        className="faq-toggle w-full p-space-md text-left flex items-center justify-between gap-space-md"
                        type="button"
                        // Clicking an open question closes it; clicking a closed one opens it
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                      >
                        <span className="font-title-sm text-title-sm text-on-surface font-bold">{item.question}</span>
                        <span className={`faq-icon material-symbols-outlined text-primary text-[22px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>expand_more</span>
                      </button>
                      {isOpen && (
                        <div className="faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
          {/* Final Call to Action Banner */}
          <section className="w-full bg-surface-container px-gutter py-space-xl lg:py-24">
            <div className="max-w-5xl mx-auto rounded-3xl bg-surface-container-lowest p-space-lg sm:p-space-xl shadow-xl flex flex-col items-center text-center gap-space-lg">
              <div className="w-16 h-16 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shadow-sm">
                <span className="material-symbols-outlined text-[32px]">auto_stories</span>
              </div>
              <div className="flex flex-col gap-space-xs max-w-2xl">
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold">Ready to conquer your subjects together?</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Join hundreds of USPF junior and senior high students currently building confidence, mastering challenging topics, and supporting each other every week.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-space-md w-full sm:w-auto">
                <Link className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold shadow-md hover:bg-primary-container transition-all" to="/signup">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                  <span className="">Sign Up as USPF Student</span>
                </Link>
                <Link className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-surface-container-low text-primary font-label-lg text-label-lg font-bold hover:bg-surface-container-high transition-colors" data-path="log-in" to="/login">
                  <span className="material-symbols-outlined text-[20px]">login</span>
                  <span className="">Log In to Account</span>
                </Link>
              </div>
              <div className="pt-space-md flex flex-wrap items-center justify-center gap-space-md text-on-surface-variant font-label-sm text-label-sm">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-tertiary text-[16px]">check_circle</span>
                  {' '}Strictly Non-Monetary
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
                  {' '}USPF Faculty Supervised
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-secondary text-[16px]">shield</span>
                  {' '}Philippine Data Privacy Compliant
                </span>
              </div>
            </div>
          </section>
          {/* Accordion Interactive Vanilla Script */}
        </div>
      </main>
      <footer className="w-full bg-surface-container-low mt-space-xl">
        <div className="max-w-7xl mx-auto px-gutter py-space-xl flex flex-col gap-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-space-lg">
            <div className="md:col-span-2 flex flex-col gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <img alt="peerlink logo.png" className="h-8 w-auto object-contain" src={logoIcon} />
                <span className="font-headline-sm text-headline-sm text-primary font-bold">PeerLink</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
                USPF Basic Education Department (JHS & SHS Cebu City Campus). Fostering collaborative peer-to-peer mentoring, academic growth, and shared success across Junior and Senior High School levels.
              </p>
              <div className="flex items-center gap-space-sm mt-space-sm">
                <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                <span className="font-label-md text-label-md text-primary">Accredited Institutional Peer Mentorship Platform</span>
              </div>
            </div>
            <div className="flex flex-col gap-space-sm">
              <span className="font-title-sm text-title-sm text-on-surface font-semibold">Platform Navigation</span>
              <div className="flex flex-col gap-space-xs">
                <Link className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" data-path="about-peerlink" to="/#about">About PeerLink</Link>
                <Link className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" data-path="how-it-works" to="/#how-it-works">How It Works</Link>
                <Link className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" to="/#faq">Frequently Asked Questions</Link>
                <Link className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" to="/safety">Safety &amp; Reporting</Link>
                <Link className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" to="/guidelines">Tutor Code of Conduct</Link>
              </div>
            </div>
            <div className="flex flex-col gap-space-sm">
              <span className="font-title-sm text-title-sm text-on-surface font-semibold">Governance & Compliance</span>
              <div className="flex flex-col gap-space-xs">
                <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" data-path="privacy-notice" href="#">Privacy Notice (RA 10173)</a>
                <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" data-path="terms-of-service" href="#">Terms of Service</a>
                <div className="mt-space-sm p-space-sm bg-surface-container rounded-lg flex items-start gap-space-xs">
                  <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">volunteer_activism</span>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Zero-fee, non-commercial peer learning initiative. No monetary transactions.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-space-lg bg-surface-container/60 rounded-xl px-space-md gap-space-sm">
            <p className="font-label-md text-label-md text-on-surface-variant text-center sm:text-left">
              © 2025 University of Southern Philippines Foundation - Basic Education Department (JHS & SHS Cebu City). Compliant with RA 10173 (Philippine Data Privacy Act of 2012).
            </p>
            <div className="flex items-center gap-space-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span className="font-label-sm text-label-sm">Protected Student Records</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}