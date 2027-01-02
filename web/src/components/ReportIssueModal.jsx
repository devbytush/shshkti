import { useEffect, useState } from 'react';
import { CheckCircle2, Flag, Loader2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ISSUE_TYPES = [
  'Wrong details',
  'Outdated deadline',
  'Broken official link',
  'Missing information',
  'Other',
];

export default function ReportIssueModal({ schemeName, schemeId, isOpen, onClose }) {
  const { t } = useLanguage();
  const [issueType, setIssueType] = useState(ISSUE_TYPES[0]);
  const [details, setDetails] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (botcheck) return;
    if (!details.trim()) return;

    if (!accessKey) {
      setStatus('error');
      setErrorMessage(
        t('Feedback form is not configured yet. Set VITE_WEB3FORMS_ACCESS_KEY in your environment.')
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Shshkti Correction: ${schemeName}`,
          from_name: 'Shshkti Portal Feedback',
          scheme_name: schemeName,
          scheme_id: String(schemeId),
          page_url: window.location.href,
          issue_type: issueType,
          message: details.trim(),
          replyto: senderEmail.trim() || undefined,
          botcheck: '',
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('success');
        setDetails('');
        setSenderEmail('');
      } else {
        setStatus('error');
        setErrorMessage(data.message || t('Could not send your report. Please try again.'));
      }
    } catch {
      setStatus('error');
      setErrorMessage(t('Network error while sending your report. Please try again.'));
    }
  };

  const handleClose = () => {
    setStatus('idle');
    setErrorMessage('');
    onClose();
  };

  return (
    <div
      className="sh-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B0A24]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="sh-modal-dialog bg-white rounded-[24px] border-[1.5px] border-[var(--line)] shadow-[0_24px_60px_rgba(59,10,36,0.28)] w-full max-w-lg p-6 md:p-7 relative">
        <button
          type="button"
          onClick={handleClose}
          aria-label={t('Close')}
          className="sh-iconbtn absolute top-4 right-4"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2.5 mb-2 pr-10">
          <span className="w-9 h-9 rounded-xl bg-[var(--plum1)] text-[var(--plum7)] grid place-items-center shrink-0">
            <Flag size={18} aria-hidden="true" />
          </span>
          <h2 id="report-modal-title" className="text-xl font-extrabold text-[var(--plum9)]">
            {t('Report an issue')}
          </h2>
        </div>

        <p className="text-sm text-[var(--muted)] mb-5">
          {t('Found wrong, outdated, or missing information on this page? Send us a quick note.')}
        </p>

        {status === 'success' ? (
          <div className="bg-[#E6F4F1] border border-[#B7DDD6] rounded-[16px] p-5 text-center">
            <CheckCircle2 size={32} className="text-[var(--safe)] mx-auto mb-2" aria-hidden="true" />
            <p className="font-bold text-[#0B4F49] mb-1">{t('Thank you! Your report was sent.')}</p>
            <p className="text-xs text-[#27524D] mb-4">
              {t('We review corrections regularly and update listings after verifying official sources.')}
            </p>
            <button type="button" onClick={handleClose} className="sh-btn sh-btn-primary text-sm min-h-[38px]">
              {t('Done')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="checkbox"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              checked={Boolean(botcheck)}
              onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
            />

            <div className="sh-field">
              <label htmlFor="report-scheme">{t('Listing')}</label>
              <input id="report-scheme" type="text" value={schemeName} readOnly className="bg-[var(--plum0)]" />
            </div>

            <div className="sh-field">
              <label htmlFor="report-type">{t('What is the issue?')}</label>
              <select
                id="report-type"
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
              >
                {ISSUE_TYPES.map((type) => (
                  <option key={type} value={type}>{t(type)}</option>
                ))}
              </select>
            </div>

            <div className="sh-field">
              <label htmlFor="report-details">{t('Details')}</label>
              <textarea
                id="report-details"
                required
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={t('Describe what is wrong, outdated, or missing (and share the official link if you have it).')}
                className="w-full border-[1.5px] border-[var(--line)] rounded-[10px] p-3 text-[15px] text-[var(--ink)] bg-white focus:outline-none focus:border-[var(--plum6)]"
              />
            </div>

            <div className="sh-field">
              <label htmlFor="report-email">{t('Your email (optional)')}</label>
              <input
                id="report-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            {status === 'error' && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {errorMessage}
              </p>
            )}

            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={handleClose} className="sh-btn sh-btn-ghost text-sm min-h-[40px] px-4">
                {t('Cancel')}
              </button>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="sh-btn sh-btn-primary text-sm min-h-[40px] px-5 disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>{t('Sending...')}</span>
                  </>
                ) : (
                  t('Send report')
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
