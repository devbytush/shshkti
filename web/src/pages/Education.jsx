import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const loanSupport = [
  {
    name: 'PM-Vidyalaxmi',
    provides:
      'Collateral-free, guarantor-free education loans; 75% government credit guarantee for the lender on loans up to ₹7.5 lakh; 3% interest subvention during the moratorium on loans up to ₹10 lakh.',
    who: 'Students admitted on merit to listed Quality Higher Education Institutions (about 860), excluding management quota. 3% subvention needs family income up to ₹8 lakh.',
    limits:
      'Subvention is limited to about 1 lakh fresh students a year and cannot be claimed with another scholarship or subvention.',
    link: 'https://www.pmvidyalaxmi.co.in',
  },
  {
    name: 'PM-USP CSIS (Central Sector Interest Subsidy)',
    provides: '100% interest subsidy during the moratorium on education loans up to ₹10 lakh.',
    who: 'Family income up to ₹4.5 lakh; approved technical/professional courses at eligible institutions.',
    limits:
      'Cannot be combined with PM-Vidyalaxmi interest subvention for the same loan. The bank files the claim.',
    link: 'https://www.pmvidyalaxmi.co.in',
  },
];

const bankLoans = [
  [
    'State Bank of India',
    'Student / Scholar / Skill / Global Ed-Vantage loans; repayment up to 15 years after course + 12 months.',
    '0.50 pp concession on applicable products (schedule 9 Jun 2026). Not on every product.',
  ],
  [
    'Indian Overseas Bank',
    'Vidya Jyothi and Vidya Suraksha.',
    '0.50 pt for female students (per Oct 2026 FAQ) — CHECK.',
  ],
  [
    'Bank of Baroda',
    'Baroda Vidya, Gyan, Scholar.',
    'Female concession offered; exact % varies — confirm per scheme.',
  ],
  [
    'Axis Bank',
    'Domestic & overseas; collateral-free up to ₹7.5 lakh; unsecured up to ₹30 lakh for prime colleges.',
    '0.50 pt lower rate in brochure; zero processing fee (CHECK).',
  ],
];

export default function Education() {
  const { t } = useLanguage();

  return (
    <main id="main" className="wrap py-8 md:py-12">
      <header className="sh-page-hero flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <h1 className="mb-0">{t('Education Funding Guide')}</h1>
        </div>
        <Link to="/scholarships" className="sh-btn sh-btn-gold text-sm min-h-[44px] shrink-0 self-start sm:self-end">
          {t('Browse scholarships →')}
        </Link>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-6 text-center">
          {t('Government Loan Support & Interest Subsidies')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {loanSupport.map((loan, idx) => (
            <article key={loan.name} className={`sh-card h-full flex flex-col min-w-0 ${idx === 1 ? 'is-gold-accent' : ''}`}>
              <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-3">{loan.name}</h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed mb-3">
                <strong className="text-[var(--plum7)]">{t('Provides:')}</strong> {loan.provides}
              </p>
              <p className="text-[var(--muted)] mb-3 text-sm leading-relaxed">
                <strong className="text-[var(--ink)]">{t('Who qualifies:')}</strong> {loan.who}
              </p>
              <p className="text-[var(--muted)] mb-4 text-sm leading-relaxed">
                <strong className="text-[var(--ink)]">{t('Key limits:')}</strong> {loan.limits}
              </p>
              <a
                href={loan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-3 border-t border-[var(--line)] inline-flex items-center gap-1.5 text-[var(--safe)] font-bold hover:underline text-sm min-h-[44px] self-start"
              >
                {t('Official portal')} <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="bg-white rounded-[20px] p-5 md:p-8 border-[1.5px] border-[var(--line)]">
          <h2 className="text-2xl font-extrabold text-[var(--plum9)] mb-4">
            {t('Bank Education Loans & Female-Student Concessions')}
          </h2>

          {/* Mobile stacked cards */}
          <div className="md:hidden space-y-3">
            {bankLoans.map(([bank, features, benefit]) => (
              <article
                key={bank}
                className="rounded-2xl bg-[var(--plum0)] border border-[var(--line)] p-4 space-y-2"
              >
                <h3 className="font-bold text-base text-[var(--plum9)]">{bank}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{features}</p>
                <p className="text-sm text-[var(--ink)] font-medium pt-1.5 border-t border-[var(--line)]">
                  {benefit}
                </p>
              </article>
            ))}
          </div>

          {/* Tablet & Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-[var(--plum9)] border-b border-[var(--line)] bg-[var(--plum0)]">
                  <th className="py-3 px-4 rounded-l-xl">{t('Bank')}</th>
                  <th className="py-3 px-4">{t('Loan features')}</th>
                  <th className="py-3 px-4 rounded-r-xl">{t('Female-student benefit')}</th>
                </tr>
              </thead>
              <tbody>
                {bankLoans.map(([bank, features, benefit]) => (
                  <tr key={bank} className="border-b border-[var(--line)] last:border-0 align-top">
                    <td className="py-3.5 px-4 font-bold text-[var(--plum9)]">{bank}</td>
                    <td className="py-3.5 px-4 text-[var(--muted)]">{features}</td>
                    <td className="py-3.5 px-4 text-[var(--ink)]">{benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[var(--muted)] mt-4 leading-relaxed">
            {t('Rates can change. Get the current rate and any concession in writing before signing. Confirm the moratorium, processing fees, collateral requirements, and whether the bank will file eligible subsidy claims.')}
          </p>
        </section>
      </Reveal>
    </main>
  );
}
