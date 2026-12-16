import { Link } from 'react-router-dom';
import { ExternalLink, GraduationCap } from 'lucide-react';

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
  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4 flex items-center justify-center gap-3">
          <GraduationCap /> Education Funding Guide
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
          Look for scholarships and grants first. Consider a loan only for the remaining gap, and confirm current terms with the official provider.
        </p>
        <Link
          to="/scholarships"
          className="inline-flex items-center gap-2 bg-[#673AB7] text-white font-bold px-6 py-3 rounded-xl hover:bg-purple-800 transition-colors text-sm"
        >
          Browse All Scholarships &amp; Fellowships →
        </Link>
      </header>

      <section className="mb-14">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-2 text-center">
          Government Loan Support &amp; Interest Subsidies
        </h2>
        <p className="text-sm text-gray-600 text-center max-w-2xl mx-auto mb-8">
          These programs support eligible students with loans or interest subsidies; they are not scholarships or grants.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loanSupport.map((loan) => (
            <article key={loan.name} className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
              <h3 className="text-xl font-bold text-[#673AB7] mb-3">{loan.name}</h3>
              <p className="text-gray-700 mb-3"><strong>Provides:</strong> {loan.provides}</p>
              <p className="text-gray-600 mb-3 text-sm"><strong>Who qualifies:</strong> {loan.who}</p>
              <p className="text-gray-600 mb-4 text-sm"><strong>Key limits:</strong> {loan.limits}</p>
              <a
                href={loan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-purple-600 font-semibold hover:underline text-sm"
              >
                Official portal <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 overflow-x-auto">
        <h2 className="text-2xl font-bold text-[#673AB7] mb-4">
          Bank Education Loans &amp; Female-Student Concessions
        </h2>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-[#673AB7] border-b border-purple-100">
              <th className="py-2 pr-4">Bank</th>
              <th className="py-2 pr-4">Loan features</th>
              <th className="py-2">Female-student benefit</th>
            </tr>
          </thead>
          <tbody>
            {bankLoans.map(([bank, features, benefit]) => (
              <tr key={bank} className="border-b border-gray-100 last:border-0 align-top">
                <td className="py-3 pr-4 font-bold text-gray-800">{bank}</td>
                <td className="py-3 pr-4 text-gray-600">{features}</td>
                <td className="py-3 text-gray-600">{benefit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-gray-500 mt-4">
          Rates can change. Get the current rate and any concession in writing before signing. Confirm the moratorium, processing fees, collateral requirements, and whether the bank will file eligible subsidy claims.
        </p>
      </section>
    </div>
  );
}
