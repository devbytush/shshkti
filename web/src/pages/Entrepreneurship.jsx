import { Link } from 'react-router-dom';

const programs = [
  { name: 'Skill India & NSDC Partners', offers: 'Free/subsidised technical training, apprenticeships, stipends, placement linkage via ITIs, JSS, sector skill councils.', link: 'https://www.skillindiadigital.gov.in' },
  { name: 'DAY-NRLM (rural) & DAY-NULM (urban)', offers: 'Mobilise poor women into self-help groups and federations for collective savings, bank credit and livelihoods. Best entry point for mothers and older women.', link: 'https://aajeevika.gov.in' },
  { name: 'PM MUDRA Yojana', offers: 'Repayable collateral-free loans for micro-enterprises: Shishu, Kishor, Tarun, Tarun Plus. A loan, not a grant — compare the EMI burden.', link: 'https://www.mudra.org.in' },
  { name: 'PMEGP', offers: 'Credit-linked margin-money subsidy for new micro-enterprises. Women are a special category with a higher subsidy rate, alongside a repayable bank loan. Prepare a simple project report.', link: 'https://kviconline.gov.in/pmegpportal' },
  { name: 'Stand-Up India', offers: 'Bank loans for greenfield enterprises by women and/or SC/ST entrepreneurs. Confirm current scheme status with the lender.', link: 'https://www.standupmitra.in' },
  { name: 'PM Vishwakarma', offers: 'Skill training, toolkit incentive, concessional collateral-free credit and market linkage for traditional artisans, including women.', link: 'https://pmvishwakarma.gov.in' },
  { name: 'Sakhi Niwas & Palna Crèches', offers: 'Safe working-women hostels and Anganwadi-cum-crèche day care for children 6 months to 6 years — removes common barriers to taking a job.', link: 'https://wcd.gov.in' },
];

export default function Entrepreneurship() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Skills & Entrepreneurship</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">Turning a degree or a skill into independent income — training, self-help groups, and women-led business support.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {programs.map((p) => (
          <div key={p.name} className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-[#673AB7] mb-2">{p.name}</h3>
            <p className="text-gray-600 mb-4">{p.offers}</p>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 font-semibold hover:underline text-sm">Official portal →</a>
          </div>
        ))}
      </div>

      <section className="bg-[#EDE7F6] rounded-3xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-4">Learning Resources & First Steps</h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">Start small: join a local SHG, complete a free Skill India course, and prepare a simple project report before approaching a bank. Always compare EMI burden — a loan must be repaid.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/schemes" className="bg-[#673AB7] text-white font-bold py-3 px-8 rounded-lg hover:bg-purple-800 transition-all">Browse All Schemes</Link>
          <Link to="/finance" className="bg-white text-[#673AB7] border border-purple-300 font-bold py-3 px-8 rounded-lg hover:bg-purple-50 transition-all">Try the EMI Calculator</Link>
        </div>
      </section>
    </div>
  );
}