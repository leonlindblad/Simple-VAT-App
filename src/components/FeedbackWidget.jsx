import { useState } from 'react';
import { sendFeedback } from '../services/feedback';

const initialForm = {
  name: '',
  email: '',
  feedbackType: 'bug',
  message: ''
};

export const FeedbackWidget = () => {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState(initialForm);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus('idle');
    setSubmitting(true);

    try {
      const result = await sendFeedback(form);
      if (result.ok) {
        setStatus('success');
        setForm(initialForm);
        return;
      }
      if (result.reason === 'missing_webhook') {
        setStatus('missing_webhook');
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 z-30 rounded-full bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-lg"
      >
        Send feedback
      </button>

      {open ? (
        <div className="fixed inset-0 z-40 bg-slate-900/50 p-4">
          <div className="mx-auto mt-10 w-full max-w-md rounded-2xl bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Beta feedback</h2>
              <button onClick={() => setOpen(false)} className="rounded-lg border border-slate-300 px-3 text-sm">
                Close
              </button>
            </div>

            <form className="space-y-3" onSubmit={onSubmit}>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Name (optional)</span>
                <input
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Example: Sam"
                  className="w-full rounded-xl border border-slate-300 px-3"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">Email (optional)</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="Example: sam@email.com"
                  className="w-full rounded-xl border border-slate-300 px-3"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">Type</span>
                <select
                  value={form.feedbackType}
                  onChange={(e) => update('feedbackType', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3"
                >
                  <option value="bug">Bug</option>
                  <option value="idea">Idea</option>
                  <option value="confusing">Something confusing</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">Message</span>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="What happened? What did you expect?"
                  className="min-h-28 w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </label>

              {status === 'success' ? (
                <p className="rounded-xl bg-teal-50 p-2 text-sm text-teal-900">Thanks. Feedback sent.</p>
              ) : null}

              {status === 'missing_webhook' ? (
                <p className="rounded-xl bg-amber-50 p-2 text-sm text-amber-900">
                  Feedback endpoint is not set yet. Add `VITE_FEEDBACK_WEBHOOK_URL` in your deploy env.
                </p>
              ) : null}

              {status === 'error' ? (
                <p className="rounded-xl bg-red-50 p-2 text-sm text-red-900">Could not send feedback. Try again.</p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white disabled:bg-slate-300"
              >
                {submitting ? 'Sending...' : 'Submit feedback'}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
};
