import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ShshktiLogo from './ShshktiLogo';

function formatIstTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const get = (type) => parts.find((p) => p.type === type)?.value || '';
  const day = get('day');
  const month = get('month');
  const year = get('year');
  const hour = get('hour');
  const minute = get('minute');
  const period = get('dayPeriod').toUpperCase();

  return `${day} ${month} ${year}, ${hour}:${minute} ${period} IST`;
}

function isReportHealthy(report) {
  if (!report || report.aborted) return false;
  const sources = report.sources_status;
  if (!sources || typeof sources !== 'object') return true;
  return Object.values(sources).every((entry) => {
    const status = entry?.status;
    return status !== 'failed' && status !== 'kept_previous';
  });
}

const helplines = [
  { number: '112', purpose: 'Emergency — police, fire, ambulance', note: 'Dial first if in danger now.' },
  { number: '181', purpose: 'Women Helpline (Mission Shakti)', note: 'Violence, abandonment, shelter, One Stop Centre referral.' },
  { number: '1098', purpose: 'Child Helpline', note: 'Children in danger, child marriage, child labour.' },
  { number: '15100', purpose: 'NALSA free legal aid', note: 'Free legal services via DLSA for all women.' },
  { number: '1930', purpose: 'Cyber crime helpline', note: 'Report online fraud quickly; also cybercrime.gov.in' },
  { number: '14408 / 1515', purpose: 'PMMVY / POSHAN queries', note: 'Confirm on pmmvy.wcd.gov.in.' },
  { number: '1800 1031', purpose: 'PM-Vidyalaxmi portal help', note: 'Confirm on portal.' },
  { number: '011-430-92248 Ext 116', purpose: 'HDFC ECSS scholarship', note: 'ecss@buddy4study.com; Mon–Fri 10:00–18:00 IST' },
  { number: '0120-6619540', purpose: 'NSP helpdesk', note: 'helpdesk@nsp.gov.in; scholarships.gov.in' },
];

const footerLinks = [
  {
    group: 'Explore',
    items: [
      { label: 'Schemes', path: '/schemes' },
      { label: 'Scholarships', path: '/scholarships' },
      { label: 'Education', path: '/education' },
    ],
  },
  {
    group: 'Get help',
    items: [
      { label: 'Rights and helplines', path: '/rights' },
      { label: 'Health', path: '/health' },
      { label: 'Money tools', path: '/finance' },
      { label: 'Skills & Entrepreneurship', path: '/entrepreneurship' },
    ],
  },
  {
    group: 'About',
    items: [
      { label: 'About Shshkti', path: '/about' },
      { label: 'Saved items', path: '/schemes?tab=saved' },
    ],
  },
];

export default function Footer() {
  const { t } = useLanguage();
  const [syncReport, setSyncReport] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/update_report.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object') {
          setSyncReport(data);
        }
      })
      .catch(() => {
        // Ignore network/JSON errors gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  const checkedLabel = formatIstTimestamp(syncReport?.checked_at_utc);
  const recordCount =
    typeof syncReport?.total_staged === 'number' ? syncReport.total_staged : null;
  const healthy = isReportHealthy(syncReport);

  return (
    <footer className="sh-footer">
      <div className="wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 mb-9">
          <div>
            <Link to="/" className="sh-logo-link inline-flex items-center mb-3">
              <ShshktiLogo size={36} light />
            </Link>
            <p className="text-sm text-[#E9B8CA] leading-relaxed max-w-xs">
              {t('Empowering Indian women with verified information on schemes, scholarships, rights and resources.')}
            </p>
          </div>

          {footerLinks.map(({ group, items }) => (
            <div key={group}>
              <h3 className="text-[17px] font-bold mb-2.5 text-white">{t(group)}</h3>
              <ul className="space-y-0.5 sm:space-y-1.5 text-sm">
                {items.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="inline-flex items-center min-h-[40px] sm:min-h-0 sm:py-0.5 text-[#E9B8CA] hover:text-white hover:underline transition-colors"
                    >
                      {t(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-[20px] bg-[var(--plum7)]/45 border border-[var(--plum7)] p-5 mb-7">
          <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
            <Phone size={17} className="text-[var(--gold)]" aria-hidden="true" /> {t('Important Helplines')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
            {helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number.replace(/\s/g, '')}`}
                className="h-full flex items-start gap-2.5 px-3 py-2.5 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-xs"
              >
                <span className="px-2 py-0.5 shrink-0 rounded-full bg-[var(--gold)] text-[var(--plum9)] font-extrabold text-[11px]">
                  {h.number.split(' ')[0]}
                </span>
                <div>
                  <p className="text-white font-semibold leading-snug">{t(h.purpose)}</p>
                  <p className="text-[#E9B8CA]/85 text-[11px]">{t(h.note)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--plum7)] pt-5 text-xs text-[#E9B8CA] leading-relaxed flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p>{t('Shshkti Portal — Informational guide based on the Women Empowerment NGO Financial Access Guide 2026–27 (verified 11 Dec 2026).')}</p>
            <p>{t('Not legal or financial advice. Amounts, deadlines and eligibility can change — always confirm on official portals before applying.')}</p>
            <p>{t('No genuine scholarship asks for a fee or an OTP. Report fraud: 1930.')}</p>
            <p className="pt-1.5 text-white/90 font-semibold">Tushar · Aditya Jha · Himanshu Baghel</p>
            <div className="pt-2 min-h-[28px] flex items-center">
              {checkedLabel ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 tabular-nums">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      healthy ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {t('Last checked:')} {checkedLabel}
                    {recordCount !== null ? ` · ${recordCount.toLocaleString('en-IN')} ${t('records')}` : ''}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-[#E9B8CA]/80 tabular-nums">
                  <span className="w-2 h-2 rounded-full bg-white/30 shrink-0" aria-hidden="true" />
                  <span>{t('Last checked:')} —</span>
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 self-start sm:self-end rounded-full border border-[var(--gold)]/45 bg-white/10 hover:bg-[var(--gold)] hover:text-[var(--plum9)] px-4 py-2 text-xs font-bold text-[#FFE08A] transition-colors shrink-0"
          >
            <ArrowUp size={14} aria-hidden="true" />
            {t('Back to top')}
          </button>
        </div>
      </div>
    </footer>
  );
}
