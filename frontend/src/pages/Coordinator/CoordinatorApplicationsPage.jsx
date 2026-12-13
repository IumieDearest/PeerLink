// CoordinatorApplicationsPage - every tutor application, with filters.
// The Overview page only shows the ones waiting for a review. This page shows all of them.
// Route: /coordinator/applications
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Footer from '../../components/Footer.jsx';
import daysAgoText from '../../components/js/daysAgoText.js';
import { apiRequest } from '../../lib/api.js';

// The filter tabs. `value` is what the API calls the status.
const filters = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'To review' },
  { value: 'waiting', label: 'Waiting for info' },
  { value: 'approved', label: 'Approved' },
  { value: 'declined', label: 'Declined' },
];

// The text and colors of each application status
const statusTags = {
  pending: { label: 'To review', colors: 'bg-secondary-fixed text-on-secondary-fixed' },
  waiting: { label: 'Waiting for info', colors: 'bg-surface-container text-primary' },
  approved: { label: 'Approved', colors: 'bg-tertiary-fixed text-tertiary-container' },
  declined: { label: 'Declined', colors: 'bg-error-container text-on-error-container' },
};

export default function CoordinatorApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/api/coordinator/applications?status=all')
      .then((result) => {
        if (active) setApplications(result);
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
  }, []);

  // How many applications each tab has, e.g. { all: 7, pending: 3, ... }
  const counts = { all: applications.length };
  for (const application of applications) {
    counts[application.status] = (counts[application.status] || 0) + 1;
  }

  // Apply the tab and the search box
  const search = searchText.trim().toLowerCase();
  const visibleApplications = applications.filter((application) => {
    if (activeFilter !== 'all' && application.status !== activeFilter) return false;
    if (search === '') return true;
    const searchable = [application.name, application.gradeLabel, ...application.subjects.map((subject) => subject.name)].join(' ').toLowerCase();
    return searchable.includes(search);
  });

  return (
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="coordinator" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
            <Link className="hover:text-primary hover:underline" to="/coordinator">Overview</Link>
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span aria-current="page" className="text-primary font-bold">Tutor Applications</span>
          </nav>

          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Tutor applications</h1>
            <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
              Review, track and revisit every application sent to the Peer Tutoring Program.
            </p>
          </div>

          {loadError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{loadError}</p>}

          <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md">
            {/* Filter tabs and search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div aria-label="Filter applications" className="flex flex-wrap gap-space-xs" role="group">
                {filters.map((filter) => (
                  <button
                    key={filter.value}
                    aria-pressed={activeFilter === filter.value}
                    className={
                      'min-h-[44px] px-space-md rounded-full font-label-lg text-label-lg transition-colors flex items-center gap-space-xs ' +
                      (activeFilter === filter.value
                        ? 'bg-primary text-on-primary font-bold'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container')
                    }
                    type="button"
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {filter.label}
                    <span className="font-label-md text-label-md opacity-80">{counts[filter.value] || 0}</span>
                  </button>
                ))}
              </div>
              <div className="relative lg:w-72">
                <label className="sr-only" htmlFor="application-search">Search applications</label>
                <span aria-hidden="true" className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant">search</span>
                <input
                  className="w-full min-h-[44px] pl-10 pr-space-md rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                  id="application-search"
                  placeholder="Search name, grade or subject"
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                />
              </div>
            </div>

            {isLoading ? (
              <p className="font-body-sm text-on-surface-variant" role="status">Loading applications…</p>
            ) : (
              <ul className="divide-y divide-outline-variant">
                {visibleApplications.map((application) => {
                  const tag = statusTags[application.status] || statusTags.pending;
                  return (
                    <li key={application.id} className="py-space-md first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center gap-space-md">
                      <div className="flex-1 flex items-start gap-space-md">
                        <span aria-hidden="true" className="w-12 h-12 shrink-0 rounded-full bg-surface-container text-primary font-label-lg text-label-lg font-bold flex items-center justify-center">
                          {application.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-space-sm gap-y-1">
                            <h2 className="font-title-sm text-title-sm font-bold text-on-surface">{application.name}</h2>
                            <span className="font-label-md text-label-md font-medium text-on-surface-variant">{application.gradeLabel}</span>
                            <span className={'px-space-sm py-0.5 rounded-full font-label-md text-label-md font-bold ' + tag.colors}>{tag.label}</span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {application.subjects.map((subject) => subject.name).join(', ')} · Average: {application.gwa}
                          </p>
                          <p className="font-label-md text-label-md font-medium text-on-surface-variant">
                            Submitted {daysAgoText(application.daysAgo)}
                            {application.status === 'pending' && !application.recommendationReceived && ' · Waiting for teacher sign-off'}
                          </p>
                        </div>
                      </div>
                      <Link
                        aria-label={(application.status === 'pending' ? 'Review ' : 'Open ') + application.name + "'s application"}
                        className={
                          'min-h-[44px] shrink-0 px-space-lg rounded-xl font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors ' +
                          (application.status === 'pending'
                            ? 'bg-primary text-on-primary hover:bg-primary-container'
                            : 'bg-surface-container text-primary hover:bg-surface-container-high')
                        }
                        to={`/coordinator/applications/${application.id}`}
                      >
                        {application.status === 'pending' ? 'Review' : 'View'}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            {!isLoading && visibleApplications.length === 0 && (
              <p className="font-body-md text-body-md text-on-surface-variant">
                {applications.length === 0 ? 'No applications have been sent yet.' : 'No applications match this filter.'}
              </p>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <BottomNav role="coordinator" />
    </div>
  );
}