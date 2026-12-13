// RateSessionPage - the tutee gives 1 to 5 stars to a finished session.
// Route: /sessions/:sessionId/rate
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import FieldError from '../../components/FieldError.jsx';
import Footer from '../../components/Footer.jsx';
import { feedbackTags } from '../../data/sampleData.js';
import { apiRequest } from '../../lib/api.js';
import { feedbackTags } from '../data/constants.js';

export default function RateSessionPage() {
  const navigate = useNavigate();

  // The session's id from the URL, e.g. /sessions/my-session-3/rate -> 'my-session-3'
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // How many stars are chosen (0 = none yet)
  const [stars, setStars] = useState(0);
  // The quick tags that are chosen, e.g. ['Patient', 'On time']
  const [chosenTags, setChosenTags] = useState([]);
  // The optional comment
  const [comment, setComment] = useState('');
  // The error message under the stars ('' = no error)
  const [starsError, setStarsError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/api/session-requests/mine')
      .then((sessions) => {
        if (active) setSession(sessions.find((item) => item.id === sessionId) || null);
      })
      .catch((error) => {
        if (active) setSubmitError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [sessionId]);

  // Runs when a star is clicked
  function chooseStars(number) {
    setStars(number);
    setStarsError('');
  }

  // Adds a quick tag, or removes it if it is already chosen
  function toggleTag(tag) {
    if (chosenTags.includes(tag)) {
      setChosenTags(chosenTags.filter((item) => item !== tag));
    } else {
      setChosenTags([...chosenTags, tag]);
    }
  }

  // Runs when "Submit feedback" is pressed
  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    if (stars === 0) {
      setStarsError('Please choose 1 to 5 stars.');
      document.getElementById('star-1').focus(); // jump to the stars
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const result = await apiRequest(`/api/sessions/${encodeURIComponent(sessionId)}/rating`, {
        method: 'POST',
        body: JSON.stringify({ rating: stars, tags: chosenTags, feedback: comment }),
      });
      navigate('/my-sessions', { state: { tab: 'past', toastMessage: result.message } });
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // If this session can't be rated, this explains why ('' = it can be rated)
  let problem = '';
  if (isLoading) problem = 'Loading session…';
  else if (!session) problem = "We couldn't find this session.";
  else if (session.status !== 'accepted' || !session.isPast) problem = 'You can rate a session after it is finished.';
  else if (session.rating !== null) problem = 'You already rated this session. Thank you!';

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="tutee" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-3xl mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">

          {/* ===== 1. Heading ===== */}
          <div>
            <Link
              className="min-h-[44px] inline-flex items-center gap-space-xs text-primary hover:underline font-label-lg text-label-lg"
              state={{ tab: 'past' }}
              to="/my-sessions"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_back</span>
              Back to My Sessions
            </Link>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Rate your session</h1>
          </div>

          {problem !== '' ? (
            /* ===== Message: this session can't be rated ===== */
            <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-lg flex flex-col items-center gap-space-sm text-center">
              <span aria-hidden="true" className="material-symbols-outlined text-[40px] text-primary">info</span>
              <p className="font-title-sm text-title-sm text-on-surface">{submitError || problem}</p>
            </section>
          ) : (
            <>
              {/* ===== 2. Session summary ===== */}
              <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex items-center gap-space-md">
                {session.tutorPhoto ? (
                  <img className="w-16 h-16 shrink-0 rounded-full object-cover" alt={'Photo of ' + session.tutorName} src={session.tutorPhoto} />
                ) : (
                  // No photo: show the initials instead
                  <span aria-hidden="true" className="w-16 h-16 shrink-0 rounded-full bg-surface-container text-primary font-title-md text-title-md font-bold flex items-center justify-center">
                    {session.tutorInitials}
                  </span>
                )}
                <div>
                  <h2 className="font-title-md text-title-md font-bold text-on-surface">{session.tutorName}</h2>
                  <p className="font-body-sm text-body-sm text-on-surface">{session.subject}: {session.topic}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{session.dateLabel}</p>
                </div>
              </section>

              {/* ===== 3. Rating form ===== */}
              <form
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-lg"
                onSubmit={handleSubmit}
              >
                {submitError && <p className="rounded-xl bg-error-container p-space-sm text-on-error-container" role="alert">{submitError}</p>}
                {/* Stars: every star is a button. aria-pressed tells screen readers which one is chosen. */}
                <fieldset aria-describedby="stars-error">
                  <legend className="font-title-sm text-title-sm font-bold text-on-surface">How was your session?</legend>
                  <div className="mt-space-sm flex flex-wrap items-center gap-space-xs">
                    {[1, 2, 3, 4, 5].map((number) => (
                      <button
                        key={number}
                        aria-label={number === 1 ? '1 star' : number + ' stars'}
                        aria-pressed={number === stars}
                        className={
                          'w-12 h-12 rounded-xl flex items-center justify-center hover:bg-surface-container-low transition-colors ' +
                          (number <= stars ? 'text-secondary-container' : 'text-outline')
                        }
                        id={'star-' + number}
                        type="button"
                        onClick={() => chooseStars(number)}
                      >
                        {/* Fill in this star and all the stars before it */}
                        <span
                          aria-hidden="true"
                          className="material-symbols-outlined text-[40px]"
                          style={{ fontVariationSettings: number <= stars ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          star
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="my-space-xs font-body-sm text-body-sm text-on-surface-variant">
                    {stars === 0 ? 'Tap a star' : stars + ' out of 5'}
                  </p>
                  <FieldError id="stars-error" message={starsError} />
                </fieldset>

                {/* Quick tags */}
                <fieldset>
                  <legend className="font-title-sm text-title-sm font-bold text-on-surface">What went well? (optional)</legend>
                  <div className="mt-space-sm flex flex-wrap gap-space-sm">
                    {feedbackTags.map((tag) => {
                      const isChosen = chosenTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          aria-pressed={isChosen}
                          className={
                            'min-h-[44px] px-space-md rounded-full border flex items-center gap-space-xs font-label-lg text-label-lg transition-colors ' +
                            (isChosen
                              ? 'border-primary bg-primary text-on-primary'
                              : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low')
                          }
                          type="button"
                          onClick={() => toggleTag(tag)}
                        >
                          {/* The check shows that a tag is chosen, not only its color */}
                          {isChosen && <span aria-hidden="true" className="material-symbols-outlined text-[18px]">check</span>}
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Comment */}
                <div className="flex flex-col gap-space-sm">
                  <label className="font-title-sm text-title-sm font-bold text-on-surface" htmlFor="comment">Comment (optional)</label>
                  <textarea
                    className="w-full p-space-md rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    id="comment"
                    maxLength="500"
                    placeholder="e.g. The diagrams made the lesson much easier!"
                    rows="4"
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                  />
                </div>

                <button
                  className="min-h-[48px] sm:self-end px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold transition-colors"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting…' : 'Submit feedback'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>

      <Footer />
      <BottomNav role="tutee" />
    </div>
  );
}
