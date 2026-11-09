// BecomeTutorPage - info page that explains how to apply as a peer tutor.
// Route: /become-a-tutor
import { Link } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';

export default function BecomeTutorPage() {
  return (
    <div className="bg-surface font-body-md text-on-surface antialiased">
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="bg-surface-container-low px-gutter border-b-0 py-space-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-[16px] text-tertiary-container">verified_user</span>
              <span className="">Safe Student Environment • Protected by RA 10173 (Data Privacy Act)</span>
            </div>
            <div className="hidden md:flex items-center gap-space-md font-label-sm text-label-sm">
              <span className="text-primary font-label-md text-label-md">USPF Basic Education</span>
              <span className="">JHS & SHS Cebu Campus</span>
              <span className="text-secondary font-label-md text-label-md">Strictly Non-Commercial</span>
            </div>
          </div>
        </div>
        <div className="h-20 max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-lg">
            <Link className="flex items-center gap-space-sm" to="/find-tutors">
              <img alt="PeerLink Logo" className="h-8 w-auto object-contain" src={logoIcon} />
              <div className="flex flex-col leading-tight">
                <span className="font-title-sm text-title-sm text-primary font-bold">PeerLink</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">USPF Cebu</span>
              </div>
            </Link>
            <nav className="hidden xl:flex items-center gap-space-xs p-space-xs bg-surface-container-low rounded-xl" data-active-classes="bg-primary-container text-on-primary font-label-md text-label-md rounded-lg shadow-sm">
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="find-tutors" to="/find-tutors">Find Tutors</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="my-sessions" to="/tutor-dashboard">My Sessions</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="become-a-tutor" to="/become-a-tutor">Become a Tutor</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="coordinator-portal" to="/coordinator">Coordinator Portal</Link>
            </nav>
          </div>
          <div className="flex items-center gap-space-md">
            <button aria-label="Notifications" className="relative p-space-sm rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors flex items-center justify-center min-w-[44px] min-h-[44px]" type="button">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
              <span className="absolute top-2 right-2 w-5 h-5 bg-error text-on-error font-label-sm text-label-sm rounded-full flex items-center justify-center ring-2 ring-surface">2</span>
            </button>
            <div className="flex items-center gap-space-sm pl-space-sm">
              <div className="hidden sm:flex flex-col text-right">
                <span className="font-label-md text-label-md text-on-surface leading-tight">Mika Santos</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-tight">Grade 9 - St. Jude</span>
              </div>
              <div className="relative flex items-center gap-space-xs">
                <img alt="Profile" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-container" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYOjL24CnBRaOurx6TOh04PNkqeuxy-GFIUy9Hx5q9zNbzjDWIzRoirV36VeGQQTg13QHq5rrD6zNkuVXreKx3sKfB7vCFfEtx3xqZFDCyQy5W0sgQ7FJakW1VUABp6gB9efk0fhuRzQKFor8N_p_JCOZTSSktJVPP2n2MvVwcgqPcAom2RDZNRm_tb-J7MEd5ULurlbxmA-rc9ps-WNoXmET9IT43fEf4HDa5dpA" />
                <div className="relative group">
                  <button className="flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm min-h-[44px] hover:bg-primary-container hover:text-on-primary transition-colors" type="button">
                    <span className="material-symbols-outlined text-[16px]">school</span>
                    <span className="font-semibold">Tutee</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
                  </button>
                  <div className="absolute right-0 top-full mt-space-xs hidden group-hover:block group-focus-within:block w-64 bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-4px_rgba(15,23,42,0.12)] p-space-xs z-50">
                    <div className="px-space-md py-space-xs font-label-sm text-label-sm text-on-surface-variant">Switch Role Perspective</div>
                    <Link className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg hover:bg-surface-container-high hover:text-on-surface text-on-surface-variant font-label-md text-label-md transition-colors" to="/tutor-dashboard">
                      <span className="material-symbols-outlined text-[18px] text-secondary">star</span>
                      <div className="flex flex-col">
                        <span className="font-semibold text-on-surface">Tutor Mode</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Carlo Reyes (Peer Mentor)</span>
                      </div>
                    </Link>
                    <Link className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg hover:bg-surface-container-high hover:text-on-surface text-on-surface-variant font-label-md text-label-md transition-colors" to="/coordinator">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-container">account_balance</span>
                      <div className="flex flex-col">
                        <span className="font-semibold text-on-surface">Coordinator View</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Ms. Fernandez (Faculty)</span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full pt-20 pb-24 md:pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="flex flex-col w-full">
          {/* Subtle decorative ambient glow container */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[840px] h-[340px] bg-gradient-to-b from-primary-fixed/60 via-surface-container-high/30 to-transparent blur-3xl pointer-events-none rounded-full"></div>
            {/* Hero Section */}
            <section className="relative max-w-7xl mx-auto px-gutter py-space-xl md:py-margin flex flex-col items-center text-center">
              {/* Cohort Badge */}
              <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-surface-container text-primary font-label-md text-label-md shadow-sm mb-space-lg">
                <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                <span>USPF Basic Education • Peer Mentorship Cohort AY 2026–2027</span>
              </div>
              {/* Hero Headline with typographic contrast */}
              <h1 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-on-surface max-w-4xl tracking-tight leading-tight">
                Empower Your Fellow USPFians.{' '}
                <br className="hidden md:inline" />
                <span className="text-primary-container">Become an Accredited Peer Tutor.</span>
              </h1>
              {/* Subtitle */}
              <p className="mt-space-md font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                Turn your subject mastery in Math, Science, English, or Tech into recognized leadership. Guide junior peers in safe, faculty-supervised learning pods at the USPF Learning Resource Center (LRC) — completely free, non-commercial, and DepEd-accredited.
              </p>
              {/* Primary Action CTAs */}
              <div className="mt-space-xl flex flex-wrap items-center justify-center gap-space-md w-full sm:w-auto">
                <Link className="inline-flex items-center justify-center gap-space-sm px-space-lg py-3 rounded-xl bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary transition-all duration-200 min-h-[48px] active:scale-[0.98]" data-path="tutor-application" to="/become-a-tutor">
                  <span className="material-symbols-outlined text-[20px]">school</span>
                  <span>Start Tutor Application</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <a className="inline-flex items-center justify-center gap-space-sm px-space-lg py-3 rounded-xl bg-surface-container-high text-primary font-label-lg text-label-lg shadow-sm hover:bg-surface-container-highest transition-all duration-200 min-h-[48px]" href="#eligibility">
                  <span className="material-symbols-outlined text-[20px]">fact_check</span>
                  <span>Check Eligibility Requirements</span>
                </a>
              </div>
              {/* Trust Badges Strip */}
              <div className="mt-space-xl grid grid-cols-2 md:grid-cols-4 gap-space-sm sm:gap-space-md w-full max-w-4xl pt-space-md">
                <div className="flex items-center justify-center gap-space-xs p-space-sm rounded-xl bg-surface-container-lowest shadow-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-[20px]">volunteer_activism</span>
                  <span className="font-label-md text-label-md font-semibold text-on-surface">Zero Commercial Fees</span>
                </div>
                <div className="flex items-center justify-center gap-space-xs p-space-sm rounded-xl bg-surface-container-lowest shadow-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary-container text-[20px]">military_tech</span>
                  <span className="font-label-md text-label-md font-semibold text-on-surface">Official DepEd Merits</span>
                </div>
                <div className="flex items-center justify-center gap-space-xs p-space-sm rounded-xl bg-surface-container-lowest shadow-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-tertiary-container text-[20px]">supervised_user_circle</span>
                  <span className="font-label-md text-label-md font-semibold text-on-surface">Faculty Supervised</span>
                </div>
                <div className="flex items-center justify-center gap-space-xs p-space-sm rounded-xl bg-surface-container-lowest shadow-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-[20px]">verified_user</span>
                  <span className="font-label-md text-label-md font-semibold text-on-surface">RA 10173 Protected</span>
                </div>
              </div>
            </section>
            {/* Key Metrics & Institutional Highlights Bento Banner */}
            <section className="max-w-7xl mx-auto px-gutter mb-space-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md p-space-lg rounded-2xl bg-surface-container-low shadow-sm">
                <div className="flex items-center gap-space-md p-space-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-[28px]">local_library</span>
                  </div>
                  <div>
                    <div className="font-headline-sm text-headline-sm text-on-surface font-bold">LRC Learning Pods</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">USPF Cebu Main Campus JHS & SHS Library Wings</div>
                  </div>
                </div>
                <div className="flex items-center gap-space-md p-space-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[28px]">workspace_premium</span>
                  </div>
                  <div>
                    <div className="font-headline-sm text-headline-sm text-on-surface font-bold">100% Free Service</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">Student-led, values-driven mutual academic support</div>
                  </div>
                </div>
                <div className="flex items-center gap-space-md p-space-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary-container">
                    <span className="material-symbols-outlined text-[28px]">shield</span>
                  </div>
                  <div>
                    <div className="font-headline-sm text-headline-sm text-on-surface font-bold">Safety Assured</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">Compliant with DepEd Child Protection Policy No. 40</div>
                  </div>
                </div>
              </div>
            </section>
            {/* Why Become a Peer Tutor (Benefits Grid) */}
            <section className="max-w-7xl mx-auto px-gutter py-space-xl">
              <div className="flex flex-col items-center text-center mb-space-xl">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">Value & Impact</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs font-bold">Why Step Forward as a Peer Tutor?</h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-space-xs">
                  Peer teaching builds exemplary character, cements your subject mastery, and earns verifiable credentials recognized across Philippine universities.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
                {/* Benefit Card 1 */}
                <div className="flex flex-col justify-between p-space-xl rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-fixed text-primary-container mb-space-md">
                      <span className="material-symbols-outlined text-[26px]">workspace_premium</span>
                    </div>
                    <span className="inline-block px-space-sm py-0.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm mb-space-xs">DepEd Co-Curricular</span>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Official DepEd Leadership & Service Merits</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                      Earn officially certified co-curricular community service hours vital for graduation honors, university admission profiles, and youth leadership scholarship portfolios.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold">
                    <span className="material-symbols-outlined text-[18px]">verified</span>
                    <span>Recorded in official USPF Student Form 137 / SF10</span>
                  </div>
                </div>
                {/* Benefit Card 2 */}
                <div className="flex flex-col justify-between p-space-xl rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary-fixed text-secondary mb-space-md">
                      <span className="material-symbols-outlined text-[26px]">psychology</span>
                    </div>
                    <span className="inline-block px-space-sm py-0.5 rounded-full bg-secondary-fixed text-secondary font-label-sm text-label-sm mb-space-xs">Cognitive Mastery</span>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Solidify Your Own Academic Mastery</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                      Teaching a complex concept cements retention through the protégé effect. Deepen your mental agility across STEM, ABM, HUMSS, and junior high school core curricula ahead of UPCAT and USTET exams.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-space-xs font-label-md text-label-md text-secondary font-semibold">
                    <span className="material-symbols-outlined text-[18px]">trending_up</span>
                    <span>94% of our peer tutors report elevated quarterly exam scores</span>
                  </div>
                </div>
                {/* Benefit Card 3 */}
                <div className="flex flex-col justify-between p-space-xl rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-tertiary-fixed text-tertiary-container mb-space-md">
                      <span className="material-symbols-outlined text-[26px]">history_edu</span>
                    </div>
                    <span className="inline-block px-space-sm py-0.5 rounded-full bg-tertiary-fixed text-tertiary-container font-label-sm text-label-sm mb-space-xs">Faculty Network</span>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Teacher & Department Chair Endorsements</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                      Build direct rapport with USPF faculty chairs. Outstanding peer tutors receive signed recommendation letters and institutional character certifications for college applications.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-space-xs font-label-md text-label-md text-tertiary-container font-semibold">
                    <span className="material-symbols-outlined text-[18px]">approval</span>
                    <span>Endorsed by USPF Basic Education Academic Committee</span>
                  </div>
                </div>
                {/* Benefit Card 4 */}
                <div className="flex flex-col justify-between p-space-xl rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-surface-container-high text-primary-container mb-space-md">
                      <span className="material-symbols-outlined text-[26px]">nest_multi_room</span>
                    </div>
                    <span className="inline-block px-space-sm py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm mb-space-xs">Controlled Environment</span>
                    <h3 className="font-title-md text-title-md text-on-surface font-bold">Safe & Structured Campus Pods</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                      Every single session occurs strictly within the monitored USPF Learning Resource Center (LRC) under designated faculty chaperone supervision. No unsupervised off-campus or unmonitored private calls.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold">
                    <span className="material-symbols-outlined text-[18px]">lock</span>
                    <span>Guaranteed zero commercialization & zero solicitation</span>
                  </div>
                </div>
              </div>
            </section>
            {/* Eligibility & Prerequisite Checklist Section */}
            <section className="max-w-7xl mx-auto px-gutter py-space-xl" id="eligibility">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                {/* Text intro and context */}
                <div className="lg:col-span-5 flex flex-col">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">Admission Criteria</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs font-bold leading-tight">Eligibility & Prerequisite Standards</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                    Because USPF peer tutors serve as academic ambassadors and role models for younger students, our Basic Education department upholds clear academic and behavioral benchmarks.
                  </p>
                  <div className="mt-space-lg p-space-md rounded-2xl bg-surface-container-low flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-primary-container text-[24px] mt-0.5">verified_user</span>
                    <div className="text-on-surface-variant">
                      <span className="font-title-sm text-title-sm text-on-surface block font-semibold">Child Protection & Privacy Mandate</span>
                      <p className="font-body-sm text-body-sm mt-0.5">
                        Complies with DepEd Order No. 40, s. 2012 (Child Protection Policy) and the Philippine Data Privacy Act of 2012 (RA 10173). Student records are handled confidentially with the USPF Registrar.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Interactive Checklist Card */}
                <div className="lg:col-span-7">
                  <div className="p-space-xl rounded-2xl bg-surface-container-lowest shadow-md">
                    <div className="flex items-center justify-between pb-space-md">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-primary text-[24px]">assignment_turned_in</span>
                        <span className="font-title-sm text-title-sm text-on-surface font-bold">Tutor Candidate Prerequisite Checklist</span>
                      </div>
                      <span className="font-label-sm text-label-sm px-space-sm py-1 rounded-full bg-primary-fixed text-primary font-bold">5 Requirements</span>
                    </div>
                    <div className="flex flex-col gap-space-sm mt-space-sm">
                      {/* Item 1 */}
                      <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low">
                        <span className="material-symbols-outlined text-primary-container text-[24px] mt-0.5">check_circle</span>
                        <div className="flex-1">
                          <div className="font-title-sm text-title-sm text-on-surface font-semibold">Active USPF Enrollment (JHS or SHS)</div>
                          <div className="font-body-sm text-body-sm text-on-surface-variant">
                            Must be currently enrolled in Grade 9, Grade 10, Grade 11, or Grade 12 at USPF Cebu Campus with active LRN status.
                          </div>
                        </div>
                      </div>
                      {/* Item 2 */}
                      <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low">
                        <span className="material-symbols-outlined text-primary-container text-[24px] mt-0.5">check_circle</span>
                        <div className="flex-1">
                          <div className="font-title-sm text-title-sm text-on-surface font-semibold">Academic Excellence in Target Subjects</div>
                          <div className="font-body-sm text-body-sm text-on-surface-variant">
                            Minimum 88% overall GWA and at least 90% quarter grade in the specific subject you want to tutor (e.g., General Math, Pre-Calculus, English, Biology).
                          </div>
                        </div>
                      </div>
                      {/* Item 3 */}
                      <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low">
                        <span className="material-symbols-outlined text-primary-container text-[24px] mt-0.5">check_circle</span>
                        <div className="flex-1">
                          <div className="font-title-sm text-title-sm text-on-surface font-semibold">Clean Disciplinary Standing</div>
                          <div className="font-body-sm text-body-sm text-on-surface-variant">
                            Verified Certificate of Good Moral Standing from the USPF Guidance & Prefect of Discipline Office.
                          </div>
                        </div>
                      </div>
                      {/* Item 4 */}
                      <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low">
                        <span className="material-symbols-outlined text-primary-container text-[24px] mt-0.5">check_circle</span>
                        <div className="flex-1">
                          <div className="font-title-sm text-title-sm text-on-surface font-semibold">Faculty Endorsement Sign-Off</div>
                          <div className="font-body-sm text-body-sm text-on-surface-variant">
                            One digital or physical signature from your current or former subject teacher vouching for your clarity and patience.
                          </div>
                        </div>
                      </div>
                      {/* Item 5 */}
                      <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low">
                        <span className="material-symbols-outlined text-primary-container text-[24px] mt-0.5">check_circle</span>
                        <div className="flex-1">
                          <div className="font-title-sm text-title-sm text-on-surface font-semibold">Signed Parent/Guardian Consent</div>
                          <div className="font-body-sm text-body-sm text-on-surface-variant">
                            Concurrence slip permitting participation during the designated campus after-school study hour pods (3:30 PM – 5:30 PM).
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* 4-Step Application Pathway */}
            <section className="max-w-7xl mx-auto px-gutter py-space-xl">
              <div className="flex flex-col items-center text-center mb-space-xl">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">Simple Onboarding</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs font-bold">Your 4-Step Pathway to Accreditation</h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-space-xs">
                  The application is fully digitized via the PeerLink portal. Complete the onboarding in under 10 minutes.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
                {/* Step 1 */}
                <div className="flex flex-col justify-between p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-space-md">
                      <span className="font-headline-md text-headline-md text-primary font-bold">01</span>
                      <span className="material-symbols-outlined text-primary-container text-[28px]">badge</span>
                    </div>
                    <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Academic Profile & LRN</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs leading-relaxed">
                      Submit your active USPF LRN, current grade level, and strand to automatically sync verified quarter marks.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm font-label-sm text-label-sm text-on-surface-variant">Estimated: 3 minutes</div>
                </div>
                {/* Step 2 */}
                <div className="flex flex-col justify-between p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-space-md">
                      <span className="font-headline-md text-headline-md text-secondary font-bold">02</span>
                      <span className="material-symbols-outlined text-secondary text-[28px]">draw</span>
                    </div>
                    <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Subject Selection & Teacher Sign-Off</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs leading-relaxed">
                      Pick 1 to 3 subjects you excel at and dispatch a one-click digital recommendation request to your subject teacher.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm font-label-sm text-label-sm text-on-surface-variant">Instant notification</div>
                </div>
                {/* Step 3 */}
                <div className="flex flex-col justify-between p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-space-md">
                      <span className="font-headline-md text-headline-md text-tertiary-container font-bold">03</span>
                      <span className="material-symbols-outlined text-tertiary-container text-[28px]">account_balance</span>
                    </div>
                    <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Guidance Clearance & Coordinator Review</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs leading-relaxed">
                      Coordinator Ms. Fernandez and guidance officers verify records and complete standard approvals within 48 hours.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm font-label-sm text-label-sm text-on-surface-variant">Review queue: ~48 hrs</div>
                </div>
                {/* Step 4 */}
                <div className="flex flex-col justify-between p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-space-md">
                      <span className="font-headline-md text-headline-md text-primary font-bold">04</span>
                      <span className="material-symbols-outlined text-primary text-[28px]">star</span>
                    </div>
                    <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Unlock Badge & Set LRC Schedule</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs leading-relaxed">
                      Receive your verified Peer Tutor badge, set your free afternoon LRC study slots, and accept peer session matches.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm font-label-sm text-label-sm text-primary font-semibold">Ready to mentor!</div>
                </div>
              </div>
            </section>
            {/* Testimonial & Mentor Spotlight Section */}
            <section className="max-w-7xl mx-auto px-gutter py-space-xl">
              <div className="p-space-xl md:p-space-xl rounded-3xl bg-surface-container-low shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                  {/* Mentor Profile Card */}
                  <div className="lg:col-span-5 flex flex-col items-center sm:items-start text-center sm:text-left bg-surface-container-lowest p-space-xl rounded-2xl shadow-sm">
                    <div className="flex items-center gap-space-md">
                      <img className="w-20 h-20 rounded-full object-cover shadow-md" data-alt="A smiling Filipino high school student named Carlo wearing a neat school uniform inside a bright modern library with books and study desks in soft focus, warmly lit by sunlight." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_bAwYNaXaDT-QRsk4Idmx9S1g3WtPoFxLC6QYEtplyNCIVNAhS1xvI2dAA1v1tnkg-kWlbPVl5lGHwyUJfVhMqEsQAxds2QtUBtRfly8ds0C5SyZD0gqeQjxa2p02Rvj9DgLcIozNP3cn5ULbcl_OCStiA71-PwgidQioJAu1PI-cK9BUhdvcOAdz2KNH95355xNxwt1EOME5enzMv6oHWdmWUVrL6pY4GREzjUU" />
                      <div>
                        <div className="flex items-center gap-space-xs">
                          <h3 className="font-title-md text-title-md text-on-surface font-bold">Carlo Reyes</h3>
                          <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                        <div className="font-label-md text-label-md text-on-surface-variant">Grade 11 • STEM Strand</div>
                        <div className="font-label-sm text-label-sm text-primary font-semibold mt-0.5">Accredited Peer Tutor • Math & Physics</div>
                      </div>
                    </div>
                    {/* Stats Bar */}
                    <div className="grid grid-cols-2 gap-space-md w-full mt-space-lg pt-space-md">
                      <div className="p-space-sm rounded-xl bg-surface-container-low text-center">
                        <span className="font-headline-sm text-headline-sm text-primary-container font-bold block">34</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Sessions Logged</span>
                      </div>
                      <div className="p-space-sm rounded-xl bg-surface-container-low text-center">
                        <span className="font-headline-sm text-headline-sm text-secondary font-bold block">4.9 / 5.0</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Peer Satisfaction</span>
                      </div>
                    </div>
                    <div className="mt-space-md flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px] text-tertiary-container">location_on</span>
                      <span>USPF LRC Pod Room 3 • Mon/Wed afternoons</span>
                    </div>
                  </div>
                  {/* Spotlight Quote & Perspective */}
                  <div className="lg:col-span-7 flex flex-col">
                    <span className="material-symbols-outlined text-primary-fixed-dim text-[48px] leading-none mb-space-sm">format_quote</span>
                    <blockquote className="font-headline-sm text-headline-sm md:font-headline-md md:text-headline-md text-on-surface font-semibold leading-snug">
                      “Mentoring Grade 9 tutees in quadratic equations helped me prepare for my own college entrance exams while helping junior classmates gain academic confidence without anxiety.”
                    </blockquote>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-space-md leading-relaxed">
                      “When I started tutoring at the USPF Learning Resource Center, I realized that true leadership isn't about competing for top spots; it's about making sure no classmate gets left behind. The faculty supervision gave my parents complete peace of mind, and my service certificate counted directly toward my senior high school honors portfolio.”
                    </p>
                    <div className="mt-space-md flex items-center gap-space-sm">
                      <span className="inline-flex items-center gap-1 font-label-md text-label-md text-tertiary-container font-bold bg-tertiary-fixed px-space-sm py-0.5 rounded-full">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        {' '}Verified Cohort AY 2025–2026
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* FAQ Section */}
            <section className="max-w-4xl mx-auto px-gutter py-space-xl">
              <div className="flex flex-col items-center text-center mb-space-xl">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">Frequently Asked Questions</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs font-bold">Questions from Prospective Peer Tutors</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                  Clear answers regarding academic balance, scheduling, and official school policies.
                </p>
              </div>
              <div className="flex flex-col gap-space-md">
                {/* FAQ 1 */}
                <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm">
                  <div className="flex items-start gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">schedule</span>
                    <div className="flex-1">
                      <h3 className="font-title-sm text-title-sm text-on-surface font-bold">How many hours per week do I need to commit?</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                        PeerLink is intentionally designed not to overwhelm your schedule. Tutors commit between{' '}
                        <strong>2 to 4 flexible hours per week</strong>
                        , held strictly during after-school study hall intervals (3:30 PM – 5:30 PM) on weekdays. You set your exact availability.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 2 */}
                <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm">
                  <div className="flex items-start gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">school</span>
                    <div className="flex-1">
                      <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Can I tutor while maintaining my honors standing?</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                        Yes! Your own academics remain top priority. The PeerLink system allows you to blackout exam weeks (Prelims, Midterms, Finals) so you have zero session requests during review periods. Teaching others also reinforces core formulas and theorems.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 3 */}
                <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm">
                  <div className="flex items-start gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">save_as</span>
                    <div className="flex-1">
                      <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Is peer tutoring paid or commercialized?</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                        No. PeerLink is an accredited{' '}
                        <strong>strictly free and non-commercial</strong>
                        {' '}peer assistance program of the USPF Basic Education Department. Tutors receive accredited leadership service merits, DepEd co-curricular certificates, and faculty recommendation endorsements instead of cash payments.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 4 */}
                <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm">
                  <div className="flex items-start gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">security</span>
                    <div className="flex-1">
                      <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Where do the mentoring sessions actually happen?</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                        All confirmed sessions take place in person inside the designated PeerLink study pods at the USPF Learning Resource Center (LRC) Main Campus. Sessions are continuously chaperoned by assigned faculty coordinators and duty teachers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* Ready to Join Bottom CTA Banner */}
            <section className="max-w-7xl mx-auto px-gutter py-space-xl mb-space-xl">
              <div className="relative overflow-hidden rounded-3xl bg-primary-container p-space-xl md:p-margin text-on-primary shadow-xl">
                {/* Subtle background watermark / logo accent */}
                <div className="absolute -right-16 -bottom-16 w-80 h-80 opacity-10 pointer-events-none flex items-center justify-center">
                  <img alt="PeerLink Embellishment" className="w-full h-full object-contain filter brightness-200" src={logoIcon} />
                </div>
                <div className="relative z-10 max-w-3xl flex flex-col">
                  <span className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-on-primary-container/20 text-on-primary font-label-md text-label-md w-fit mb-space-md">
                    <span className="material-symbols-outlined text-[16px]">groups</span>
                    <span>Active Student Cohort</span>
                  </span>
                  <h2 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg font-bold leading-tight">Ready to make an impact in your school community?</h2>
                  <p className="font-body-lg text-body-lg text-surface-container-high/90 mt-space-md leading-relaxed">
                    Join over 48 active student mentors making USPF stronger every day. Inspire your fellow JHS and SHS learners while building an outstanding leadership portfolio.
                  </p>
                  <div className="mt-space-xl flex flex-wrap items-center gap-space-md">
                    <Link className="inline-flex items-center justify-center gap-space-sm px-space-xl py-3.5 rounded-xl bg-secondary-container text-on-secondary-container font-label-lg text-label-lg shadow-lg hover:brightness-105 transition-all duration-200 min-h-[48px] active:scale-[0.98]" data-path="tutor-application" to="/become-a-tutor">
                      <span className="material-symbols-outlined text-[22px]">how_to_reg</span>
                      <span className="font-bold">Apply Now as a Peer Tutor</span>
                    </Link>
                    <a className="inline-flex items-center justify-center gap-space-sm px-space-lg py-3.5 rounded-xl bg-on-primary/10 hover:bg-on-primary/20 text-on-primary font-label-lg text-label-lg transition-colors min-h-[48px]" href="#">
                      <span className="material-symbols-outlined text-[20px]">description</span>
                      <span>View Tutor Guidelines & DepEd Policy</span>
                    </a>
                  </div>
                  <div className="mt-space-xl pt-space-md flex flex-wrap items-center gap-space-lg text-on-primary-container text-label-sm font-label-sm">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">verified</span>
                      {' '}DepEd Basic Ed Recognized
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">security</span>
                      {' '}RA 10173 Student Data Compliant
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">schedule</span>
                      {' '}48-Hour Application Turnaround
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <footer className="w-full bg-surface-container-low mt-margin">
        <div className="max-w-7xl mx-auto px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-center md:justify-start gap-space-sm">
              <img alt="PeerLink Logo" className="w-auto object-contain h-8" src={logoIcon} />
              <span className="font-title-sm text-title-sm text-primary font-bold">USPF PeerLink</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              University of Southern Philippines Foundation • Basic Education Department (JHS & SHS) • Free Peer Academic Assistance Program
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-md font-label-sm text-label-sm text-on-surface-variant">
            <span className="bg-surface-container px-space-md py-space-xs rounded-full text-on-surface">Republic Act 10173 Verified</span>
            <span className="">Cebu City Campus</span>
            <span className="">Peer-to-Peer Academic Assistance</span>
          </div>
        </div>
      </footer>
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl shadow-[0_-2px_10px_rgba(0,0,0,0.06)] xl:hidden">
        <nav className="grid grid-cols-4 h-16 max-w-md mx-auto items-center px-gutter-mobile" data-active-classes="text-primary font-semibold">
          <Link className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" to="/find-tutors">
            <span className="material-symbols-outlined text-[22px]">home</span>
            <span className="font-label-sm text-label-sm">Home</span>
          </Link>
          <Link className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" to="/find-tutors">
            <span className="material-symbols-outlined text-[22px]">search</span>
            <span className="font-label-sm text-label-sm">Find</span>
          </Link>
          <Link className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" to="/tutor-dashboard">
            <span className="material-symbols-outlined text-[22px]">calendar_month</span>
            <span className="font-label-sm text-label-sm">Sessions</span>
          </Link>
          <a className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" data-path="student-profile" href="#">
            <span className="material-symbols-outlined text-[22px]">person</span>
            <span className="font-label-sm text-label-sm">Profile</span>
          </a>
        </nav>
      </div>
    </div>
  );
}
