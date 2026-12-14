import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { CalendarClock, GraduationCap, ExternalLink } from 'lucide-react';
import { useSchemeCatalog } from '../data/schemeCatalog';

const loanSupport = [
  {
    name: 'PM-Vidyalaxmi',
    provides: 'Collateral-free, guarantor-free education loans; 75% government credit guarantee for the lender on loans up to ₹7.5 lakh; 3% interest subvention during the moratorium on loans up to ₹10 lakh.',
    who: 'Students admitted on merit to listed Quality Higher Education Institutions (about 860), excluding management quota. 3% subvention needs family income up to ₹8 lakh.',
    limits: 'Subvention limited to about 1 lakh fresh students a year; not for students getting another scholarship/subvention.',
    link: 'https://www.pmvidyalaxmi.co.in',
  },
  {
    name: 'PM-USP CSIS (Central Sector Interest Subsidy)',
    provides: '100% interest subsidy during the moratorium on education loans up to ₹10 lakh.',
    who: 'Family income up to ₹4.5 lakh; approved technical/professional courses at eligible institutions.',
    limits: 'Cannot be combined with PM-Vidyalaxmi interest subvention for the same loan. The bank files the claim.',
    link: 'https://www.pmvidyalaxmi.co.in',
  },
];

const bankLoans = [
  ['State Bank of India', 'Student / Scholar / Skill / Global Ed-Vantage loans; repayment up to 15 years after course + 12 months.', '0.50 pp concession on applicable products (schedule 9 Jun 2026). Not on every product.'],
  ['Indian Overseas Bank', 'Vidya Jyothi and Vidya Suraksha.', '0.50 pt for female students (per Oct 2026 FAQ) — CHECK.'],
  ['Bank of Baroda', 'Baroda Vidya, Gyan, Scholar.', 'Female concession offered; exact % varies — confirm per scheme.'],
  ['Axis Bank', 'Domestic & overseas; collateral-free up to ₹7.5 lakh; unsecured up to ₹30 lakh for prime colleges.', '0.50 pt lower rate in brochure; zero processing fee (CHECK).'],
];

export default function Education() {
  const { schemes, loading, error } = useSchemeCatalog();
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 18;
  const scholarships = schemes.filter(s => ['Scholarship', 'Fellowship'].includes(s.type));
  const filtered = scholarships.filter(s =>
    (s.name + s.description + s.eligibility + s.benefits).toLowerCase().includes(query.toLowerCase())
  );
  const pageCount = Math.ceil(filtered.length / pageSize);
  const visibleScholarships = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4 flex items-center justify-center gap-3"><GraduationCap /> Education & Scholarships</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">Non-repayable scholarships first — then concessional loans and interest subsidies for the remaining gap. A loan is debt, not a grant.</p>
        {loading && <p className="text-sm text-gray-500 mt-2">Loading scraped scholarships and fellowships…</p>}
        {error && <p className="text-sm text-red-700 mt-2">Could not load scraped scholarships: {error.message}</p>}
      </div>

      {/* Deadline dashboard */}
      <section className="bg-[#EDE7F6] rounded-3xl p-6 md:p-8 border border-purple-200 mb-12">
        <h2 className="text-2xl font-bold text-[#673AB7] mb-3 flex items-center gap-2"><CalendarClock /> ACT NOW — 2026–27 openings</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-gray-800">
          <li>• <strong>HDFC Parivartan ECSS</strong> — Classes 1–12 to PG; closes 15 Dec 2026 (extended).</li>
          <li>• <strong>Kotak Kanya</strong> — girls, 75%+ in Class 12; latest listing 15 Dec 2026 (CHECK the live page).</li>
          <li>• <strong>AICTE Pragati (girls)</strong> — ₹50,000/yr, income up to ₹8 lakh; closes 31 Dec 2026 (extended).</li>
          <li>• <strong>Federal Bank Hormis</strong> — 7 states, income up to ₹3 lakh; closes 31 Dec 2026.</li>
          <li>• <strong>Azim Premji Round 2</strong> — submit 10–31 Jan 2027; register & upload documents now.</li>
          <li>• Closed for 2026–27: SBI Asha, Reliance Foundation UG, Santoor, Sashakt — track their 2027 cycles.</li>
        </ul>
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-4">Deadlines move — confirm the date on the official portal the day you apply. No scholarship ever asks for a fee or an OTP.</p>
      </section>

      <div className="max-w-xl mx-auto mb-8">
        <input
          value={query} onChange={e => { setQuery(e.target.value); setCurrentPage(1); }}
          placeholder="Search scholarships… try Pragati, Kotak, Sukanya"
          aria-label="Search scholarships"
          className="w-full border-2 border-purple-200 rounded-2xl px-5 py-3 focus:outline-none focus:border-[#673AB7]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {visibleScholarships.map(s => (
          <motion.div key={s.id} whileHover={{ y: -5 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-bold uppercase bg-purple-100 text-purple-700 px-2 py-1 rounded">{s.type}</span>
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${s.status === 'VERIFIED' ? 'bg-green-100 text-green-700' : s.status === 'CHECK' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{s.statusLabel || s.status}</span>
            </div>
            <h3 className="text-lg font-bold text-[#673AB7] mb-2">{s.name}</h3>
            <p className="text-gray-600 text-sm mb-3 flex-1 line-clamp-3">{s.description}</p>
            <p className="text-sm text-gray-500"><span className="font-semibold text-gray-800">Eligibility:</span> {s.eligibility}</p>
            <p className="text-sm text-gray-500"><span className="font-semibold text-gray-800">Benefit:</span> {s.benefits}</p>
            <p className="text-sm text-amber-700 font-semibold mt-1">Deadline: {s.deadline}</p>
            {s.isScraped && <p className="text-xs text-gray-500 mt-2">Scraped listing; confirm details on the official portal.</p>}
            <div className="flex justify-between items-center mt-4">
              <Link to={`/scheme/${s.id}`} className="text-purple-600 text-sm font-semibold hover:underline">View details →</Link>
              {s.officialLink && <a href={s.officialLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#673AB7]">Official <ExternalLink size={14} /></a>}
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-center text-gray-500 py-10">No scholarships match “{query}”. Try a different word or browse all schemes.</p>
        )}
      </div>
      {filtered.length > 0 && (
        <div className="mb-12 flex flex-wrap items-center justify-center gap-4 text-sm">
          <span className="text-gray-500">{filtered.length} scholarships and fellowships</span>
          {pageCount > 1 && (
            <>
              <button
                type="button"
                onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                className="rounded-lg bg-[#EDE7F6] px-4 py-2 font-semibold text-[#673AB7] disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-gray-600">Page {currentPage} of {pageCount}</span>
              <button
                type="button"
                onClick={() => setCurrentPage(page => Math.min(pageCount, page + 1))}
                disabled={currentPage === pageCount}
                className="rounded-lg bg-[#EDE7F6] px-4 py-2 font-semibold text-[#673AB7] disabled:opacity-50"
              >
                Next
              </button>
            </>
          )}
        </div>
      )}

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-6 text-center">Government Loan Support</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loanSupport.map(l => (
            <div key={l.name} className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
              <h3 className="text-xl font-bold text-[#673AB7] mb-3">{l.name}</h3>
              <p className="text-gray-700 mb-3"><strong>Provides:</strong> {l.provides}</p>
              <p className="text-gray-600 mb-3 text-sm"><strong>Who qualifies:</strong> {l.who}</p>
              <p className="text-gray-600 mb-4 text-sm"><strong>Key limits:</strong> {l.limits}</p>
              <a href={l.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 font-semibold hover:underline text-sm">Official portal →</a>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 mt-6 overflow-x-auto">
          <h3 className="text-xl font-bold text-[#673AB7] mb-4">Bank Education Loans & the Female Concession</h3>
          <table className="w-full text-sm text-left">
            <thead><tr className="text-[#673AB7] border-b border-purple-100">
              <th className="py-2 pr-4">Bank</th><th className="py-2 pr-4">Loan features</th><th className="py-2">Female-student benefit</th>
            </tr></thead>
            <tbody>
              {bankLoans.map(([bank, feat, benefit]) => (
                <tr key={bank} className="border-b border-gray-100 last:border-0 align-top">
                  <td className="py-3 pr-4 font-bold text-gray-800">{bank}</td>
                  <td className="py-3 pr-4 text-gray-600">{feat}</td>
                  <td className="py-3 text-gray-600">{benefit}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-4">Rates are floating — never accept a verbal quote. Get the current rate and the concession in writing (sanction letter). Ask: fixed/floating? moratorium length? simple or compounding interest? processing fee? collateral/co-borrower? will the bank file CSIS/PM-Vidyalaxmi claims? total repayment?</p>
        </div>
      </section>

    </div>
  );
}