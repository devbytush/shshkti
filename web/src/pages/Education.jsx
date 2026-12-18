import { Link } from 'react-router-dom';
import { ExternalLink, GraduationCap } from 'lucide-react';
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
    <main id="main" className="wrap py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="text-[clamp(30px,4.2vw,46px)] font-extrabold text-[var(--plum9)] mb-4 flex items-center justify-center gap-3">
          <GraduationCap className="text-[var(--plum6)]" size={36} aria-hidden="true" />
          {t('Education Funding Guide')}
        </h1>
        <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl mx-auto mb-6">
          {t('Look for scholarships and grants first. Consider a loan only for the remaining gap, and confirm current terms with the official provider.')}
        </p>
        <Link to="/scholarships" className="sh-btn sh-btn-primary text-sm">
          {t('Browse All Scholarships & Fellowships →')}
        </Link>
      </header>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-2 text-center">
          {t('Government Loan Support & Interest Subsidies')}
        </h2>
        <p className="text-sm text-[var(--muted)] text-center max-w-2xl mx-auto mb-8">
          {t('These programs support eligible students with loans or interest subsidies; they are not scholarships or grants.')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loanSupport.map((loan, idx) => (
            <article key={loan.name} className={`sh-card ${idx === 1 ? 'is-gold-accent' : ''}`}>
              <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-3">{loan.name}</h3>
              <p className="text-[var(--ink)] text-sm mb-3">
                <strong className="text-[var(--plum7)]">{t('Provides:')}</strong> {loan.provides}
              </p>
              <p className="text-[var(--muted)] mb-3 text-sm">
                <strong className="text-[var(--ink)]">{t('Who qualifies:')}</strong> {loan.who}
              </p>
              <p className="text-[var(--muted)] mb-4 text-sm">
                <strong className="text-[var(--ink)]">{t('Key limits:')}</strong> {loan.limits}
              </p>
              <a
                href={loan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--safe)] font-bold hover:underline text-sm"
              >
                {t('Official portal')} <ExternalLink size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-[20px] p-6 md:p-8 border-[1.5px] border-[var(--line)] overflow-x-auto">
        <h2 className="text-2xl font-extrabold text-[var(--plum9)] mb-4">
          {t('Bank Education Loans & Female-Student Concessions')}
        </h2>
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
        <p className="text-xs text-[var(--muted)] mt-4">
          {t('Rates can change. Get the current rate and any concession in writing before signing. Confirm the moratorium, processing fees, collateral requirements, and whether the bank will file eligible subsidy claims.')}
        </p>
      </section>
    </main>
  );
}
