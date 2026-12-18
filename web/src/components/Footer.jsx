import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ShshktiLogo from './ShshktiLogo';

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

  return (
    <footer className="sh-footer">
      <div className="wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-7 mb-9">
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
              <ul className="space-y-1.5 text-sm">
                {items.map(({ label, path }) => (
                  <li key={label}>
                    <Link to={path} className="inline-block py-0.5 text-[#E9B8CA] hover:text-white hover:underline transition-colors">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number.replace(/\s/g, '')}`}
                className="flex items-start gap-2.5 px-3 py-2 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-xs"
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

        <div className="border-t border-[var(--plum7)] pt-5 text-xs text-[#E9B8CA] leading-relaxed flex flex-col gap-1">
          <p>{t('Shshkti Portal — Informational guide based on the Women Empowerment NGO Financial Access Guide 2026–27 (verified 11 Dec 2026).')}</p>
          <p>{t('Not legal or financial advice. Amounts, deadlines and eligibility can change — always confirm on official portals before applying.')}</p>
          <p>{t('No genuine scholarship asks for a fee or an OTP. Report fraud: 1930.')}</p>
          <p className="pt-2 text-white/90 font-semibold">Tushar · Aditya Jha · Himanshu Baghel</p>
        </div>
      </div>
    </footer>
  );
}
