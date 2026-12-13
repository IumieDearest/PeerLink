// SafetyReportingPage - how PeerLink keeps students safe, and a form to report a concern.
// Route: /safety  (anyone can read it, but you must be logged in to send a report)
import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell.jsx';
import FieldError from '../components/FieldError.jsx';
import { useAuth } from '../auth/AuthContext.jsx';
import { apiRequest } from '../lib/api.js';
import { guidanceOffice, programCoordinator } from '../data/contacts.js';

const MAX_DESCRIPTION = 1000;

const categories = [
  'Harassment or bullying',
  'Asking for money, gifts or favors',
  'Doing graded work for a student',
  'Meeting outside the campus',
  'Sharing private information',
  'Other concern',
];

const policyCards = [
  { icon: 'front_hand', title: 'Zero tolerance policy', text: 'Bullying, harassment, coercion and unfair favors are never allowed. Breaking this rule means suspension right away.' },
  { icon: 'meeting_room', title: 'Supervised learning spaces', text: 'Sessions happen only in the school Learning Resource Center or science labs, during school hours, with a teacher nearby.' },
  { icon: 'support_agent', title: 'Fast help from faculty', text: 'Every report goes to the Basic Ed Guidance Counselors and the Child Protection Committee. Urgent reports are handled the same day.' },
];

const steps = [
  { icon: 'lock', title: '1. Send a private report', text: 'Fill in the form below. If you choose to stay confidential, tutors and peers are never told who reported.' },
  { icon: 'fact_check', title: '2. The coordinator reviews it', text: 'A faculty coordinator checks the report and the session records within 24 hours (the same day if it is urgent).' },
  { icon: 'handshake', title: '3. We help you fix it', text: 'The Guidance Office makes a caring, no-blame plan. You can be matched with a different tutor right away.' },
];

// The contact cards come from src/data/contacts.js (edit the details there)
const contacts = [
  { office: guidanceOffice.office, name: guidanceOffice.name, detail: guidanceOffice.location, extra: guidanceOffice.hours },
  { office: programCoordinator.office, name: programCoordinator.name, detail: programCoordinator.role, extra: programCoordinator.email },
];

const inputClass =
  'w-full min-h-[48px] px-space-md py-space-sm rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary';
const labelClass = 'font-label-lg text-label-lg text-on-surface';

const emptyForm = { category: '', involved: '', reference: '', urgency: 'standard', description: '', confidential: true, certified: false };

export default function SafetyReportingPage() {
  const { user } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // The reference code the server gives back (e.g. 'SR-3F9A12BC'). '' = not sent yet.
  const [sentReference, setSentReference] = useState('');

  function updateField(name, value) {
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return;
    setSubmitError('');
    const newErrors = {};
    if (form.category === '') newErrors.category = 'Please choose what the report is about.';
    if (form.reference.trim() === '') newErrors.reference = 'Please write the session date and place.';
    if (form.description.trim().length < 20) newErrors.description = 'Please describe what happened in at least 20 characters.';
    if (!form.certified) newErrors.certified = 'Please confirm that your report is true.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSending(true);
    try {
      const result = await apiRequest('/api/safety-reports', {
        method: 'POST',
        body: JSON.stringify({
          category: form.category,
          involvedName: form.involved,
          sessionReference: form.reference,
          urgency: form.urgency,
          description: form.description,
          confidential: form.confidential,
          certified: form.certified,
        }),
      });
      setSentReference(result.reference);
      window.scrollTo(0, 0);
    } catch (error) {
      // If the server says which box is wrong, show the message under that box
      const fieldNames = { sessionReference: 'reference', involvedName: 'involved' };
      const fieldName = fieldNames[error.field] || error.field;
      if (fieldName) setErrors({ [fieldName]: error.message });
      else setSubmitError(error.message);
    } finally {
      setIsSending(false);
    }
  }

  function resetForm() {
    setForm(emptyForm);
    setErrors({});
    setSubmitError('');
    setSentReference('');
  }

  return (
    <PageShell>
      <main className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter pt-space-md md:pt-space-lg pb-12 flex flex-col gap-space-xl">
        {/* Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-surface-container-low to-surface-container p-space-lg md:p-space-xl flex flex-col gap-space-md">
          <span className="self-start px-space-md py-space-xs rounded-full bg-surface-container-lowest text-primary font-label-md text-label-md font-bold">
            USPF Basic Education Child Protection Protocol
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Safety, child protection and reporting</h1>
          <p className="max-w-3xl font-body-md text-body-md text-on-surface-variant">
            PeerLink is a safe, supervised, non-commercial place to learn. All peer tutoring happens on campus, in monitored learning spaces, with a faculty chaperone.
          </p>
          <div className="flex flex-wrap gap-space-sm font-label-md text-label-md">
            <span className="px-space-md py-space-xs rounded-full bg-surface-container-lowest text-on-surface">DepEd Order No. 40, s. 2012</span>
            <span className="px-space-md py-space-xs rounded-full bg-surface-container-lowest text-on-surface">Republic Act 10173 (Data Privacy)</span>
            <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed text-on-secondary-fixed">Cebu City campus only</span>
          </div>
        </section>

        {/* Policies */}
        <section aria-label="Safety policies" className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {policyCards.map((card) => (
            <div key={card.title} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-sm">
              <span aria-hidden="true" className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center material-symbols-outlined">{card.icon}</span>
              <h2 className="font-title-md text-title-md font-bold text-on-surface">{card.title}</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{card.text}</p>
            </div>
          ))}
        </section>

        {/* How it works */}
        <section className="flex flex-col gap-space-md">
          <div className="text-center">
            <h2 className="font-headline-md text-headline-md text-primary font-bold">How reports are handled</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Your safety and privacy come first. Reports are only shared with the welfare team.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {steps.map((step) => (
              <div key={step.title} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-sm">
                <span aria-hidden="true" className="material-symbols-outlined text-[28px] text-primary">{step.icon}</span>
                <h3 className="font-title-sm text-title-sm font-bold text-on-surface">{step.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Report form and contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg items-start">
          <section className="lg:col-span-2 bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg" id="report">
            <h2 className="font-title-lg text-title-lg font-bold text-primary">Confidential incident report</h2>

            {!user ? (
              <div className="mt-space-md p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
                <p className="font-body-md text-body-md text-on-surface">Please log in to send a report, so the coordinator can follow up with you.</p>
                <Link className="self-start min-h-[44px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center" state={{ from: '/safety' }} to="/login">
                  Log in
                </Link>
              </div>
            ) : sentReference !== '' ? (
              <div className="mt-space-md p-space-md rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex flex-col gap-space-sm" role="status">
                <p className="flex items-center gap-space-xs font-title-sm text-title-sm font-bold">
                  <span aria-hidden="true" className="material-symbols-outlined">check_circle</span>
                  Report received
                </p>
                <p className="font-body-md text-body-md">
                  Thank you for speaking up. Your reference number is <strong>{sentReference}</strong>. A faculty coordinator will review it {form.urgency === 'immediate' ? 'today' : 'within 24 hours'}.
                  {form.confidential ? ' Your name will be kept confidential.' : ''}
                </p>
                <button className="self-start min-h-[44px] px-space-lg rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold" type="button" onClick={resetForm}>
                  Send another report
                </button>
              </div>
            ) : (
              <form className="mt-space-md flex flex-col gap-space-md" noValidate onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className={labelClass} htmlFor="report-category">What is this about? *</label>
                    <select aria-describedby="category-error" aria-invalid={Boolean(errors.category)} className={inputClass} id="report-category" value={form.category} onChange={(event) => updateField('category', event.target.value)}>
                      <option value="">Choose one…</option>
                      {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                    <FieldError id="category-error" message={errors.category} />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className={labelClass} htmlFor="report-involved">Peer or tutor involved</label>
                    <input className={inputClass} id="report-involved" placeholder="Name, or “Unknown”" type="text" value={form.involved} onChange={(event) => updateField('involved', event.target.value)} />
                  </div>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className={labelClass} htmlFor="report-reference">Session date and place *</label>
                  <input aria-describedby="reference-error" aria-invalid={Boolean(errors.reference)} className={inputClass} id="report-reference" placeholder="e.g. Nov 12, 2026 - LRC Table #4" type="text" value={form.reference} onChange={(event) => updateField('reference', event.target.value)} />
                  <FieldError id="reference-error" message={errors.reference} />
                </div>

                <fieldset className="flex flex-col gap-space-xs">
                  <legend className={labelClass}>How urgent is it? *</legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    {[{ value: 'standard', label: 'Standard (within 24 hours)' }, { value: 'immediate', label: 'Urgent (today)' }].map((option) => (
                      <label key={option.value} className={'min-h-[48px] px-space-md rounded-xl border flex items-center gap-space-sm cursor-pointer font-label-lg text-label-lg ' + (form.urgency === option.value ? 'border-primary bg-surface-container text-primary font-bold' : 'border-outline-variant text-on-surface-variant')}>
                        <input checked={form.urgency === option.value} className="accent-[#00236f]" name="urgency" type="radio" value={option.value} onChange={(event) => updateField('urgency', event.target.value)} />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-space-xs">
                  <label className={labelClass} htmlFor="report-description">What happened? *</label>
                  <textarea
                    aria-describedby="description-count description-error"
                    aria-invalid={Boolean(errors.description)}
                    className={inputClass}
                    id="report-description"
                    maxLength={MAX_DESCRIPTION}
                    placeholder="Please describe what happened, calmly and with facts: what was said or done, and where."
                    rows="5"
                    value={form.description}
                    onChange={(event) => updateField('description', event.target.value)}
                  />
                  <div className="flex justify-between gap-space-sm">
                    <FieldError id="description-error" message={errors.description} />
                    <span className="ml-auto font-label-md text-label-md text-on-surface-variant" id="description-count">{form.description.length} / {MAX_DESCRIPTION}</span>
                  </div>
                </div>

                <p className="p-space-md rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant">
                  Have screenshots or notes? Do not upload them here. Bring them to the Guidance Office when the coordinator contacts you.
                </p>

                <label className="flex items-start gap-space-sm cursor-pointer font-body-md text-body-md text-on-surface">
                  <input checked={form.confidential} className="mt-1 w-5 h-5 accent-[#00236f]" type="checkbox" onChange={(event) => updateField('confidential', event.target.checked)} />
                  Keep my name confidential
                </label>

                <div className="flex flex-col gap-space-xs">
                  <label className="flex items-start gap-space-sm cursor-pointer font-body-md text-body-md text-on-surface">
                    <input aria-describedby="certified-error" aria-invalid={Boolean(errors.certified)} checked={form.certified} className="mt-1 w-5 h-5 accent-[#00236f]" type="checkbox" onChange={(event) => updateField('certified', event.target.checked)} />
                    I confirm that I am sending this report in good faith, to the Basic Education faculty coordinator and Child Protection Committee.
                  </label>
                  <FieldError id="certified-error" message={errors.certified} />
                </div>

                {submitError && <p className="p-space-md rounded-xl bg-error-container text-on-error-container" role="alert">{submitError}</p>}

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-space-sm">
                  <button className="min-h-[48px] px-space-lg rounded-xl bg-surface-container text-primary font-label-lg text-label-lg" type="button" onClick={resetForm}>
                    Clear form
                  </button>
                  <button className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold disabled:opacity-60" disabled={isSending} type="submit">
                    {isSending ? 'Sending…' : 'Submit confidential report'}
                  </button>
                </div>
              </form>
            )}
          </section>

          <aside className="flex flex-col gap-space-md">
            <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-md">
              <h2 className="font-title-md text-title-md font-bold text-on-surface">Campus contacts</h2>
              {contacts.map((contact) => (
                <div key={contact.name} className="p-space-md rounded-xl bg-surface-container-low">
                  <p className="font-label-md text-label-md text-secondary font-bold uppercase">{contact.office}</p>
                  <p className="font-title-sm text-title-sm font-bold text-on-surface">{contact.name}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{contact.detail}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{contact.extra}</p>
                </div>
              ))}
              <Link className="min-h-[44px] flex items-center justify-between gap-space-sm text-primary hover:underline font-label-lg text-label-lg" to="/guidelines">
                Tutor code of conduct
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
            </section>
            <p className="px-space-md font-body-sm text-body-sm text-on-surface-variant">
              In an emergency, go to the nearest faculty member or the Guidance Office right away.
            </p>
          </aside>
        </div>
      </main>
    </PageShell>
  );
}