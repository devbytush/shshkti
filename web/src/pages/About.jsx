import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">About Shshkti</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Shshkti is an Indian women empowerment platform designed to help women discover government schemes, scholarships, educational opportunities, financial resources, legal rights, healthcare information, and employment opportunities.</p>
        </div>

        <section className="bg-white rounded-3xl shadow-sm border border-purple-100 p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-[#673AB7] mb-6">Our Mission & Vision</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>Women's financial independence in India is built from many small, well-timed benefits across a lifetime: a birth certificate that unlocks a Sukanya Samriddhi account, a free school seat, a scholarship at 18, an education loan at 20, a business loan in the late twenties, maternity support, and a pension in old age.</p>
            <p>Each benefit has its own portal, rules and deadline. When one link is missed — usually because a family heard about it a week too late — the whole chain weakens, and the cost most often falls on the girl's education.</p>
            <p>Shshkti exists to close that information gap: timely, trusted, verified guidance in simple language, so every woman can Learn, Discover, Access and Grow.</p>
          </div>
        </section>

        <section className="bg-[#EDE7F6] rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-[#673AB7] mb-6">Women Empowerment Extension Outreach Project</h2>
          <p className="text-gray-700 mb-6">A college-led outreach initiative that connects campus volunteers with admitted but fee-strapped girl students and community women, using verified scheme information to unlock external funding.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold text-[#673AB7] mb-2">Objectives</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Map schemes, CSR scholarships and loans across the female life cycle.</li>
                <li>• Re-verify amounts, eligibility and deadlines; flag conflicts honestly.</li>
                <li>• Protect families from fraud and over-borrowing.</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold text-[#673AB7] mb-2">Activities</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Help desks using deadline dashboards and document checklists.</li>
                <li>• Application mentoring and verification follow-up.</li>
                <li>• Financial literacy and anti-fraud drives.</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold text-[#673AB7] mb-2">Impact</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Scholarships and subsidies mobilised per beneficiary.</li>
                <li>• Retention from first to final year and graduation.</li>
                <li>• Transition to formal employment or enterprise.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-sm border border-purple-100 p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-[#673AB7] mb-6">How Our 5-Stage Pipeline Works</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {[
              { stage: '1', title: 'Admission', desc: 'Girl receives college admission' },
              { stage: '2', title: 'Non-debt aid', desc: 'Scholarships first (HDFC, Kotak, Federal, Azim Premji, AICTE Pragati)' },
              { stage: '3', title: 'Concessional loans', desc: 'Bank education loans; 0.50% female concession where offered' },
              { stage: '4', title: 'State subsidies', desc: 'PM-Vidyalaxmi / CSIS interest subvention and credit guarantee' },
              { stage: '5', title: 'Outcome', desc: 'Lower cost, less dropout risk, graduation, job, independence' }
            ].map((s) => (
              <div key={s.stage} className="bg-purple-50 rounded-2xl p-4">
                <div className="w-10 h-10 bg-[#673AB7] text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">{s.stage}</div>
                <h3 className="font-bold text-[#673AB7] mb-1">{s.title}</h3>
                <p className="text-xs text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 mt-6 text-sm">Governance principle: Shshkti acts only as an independent guidance and access facilitator. We do not guarantee any sanction, do not charge undisclosed fees, and never keep passwords, OTPs or banking credentials.</p>
        </section>

        <section className="text-center">
          <p className="text-gray-600 mb-6">Content is based on the <em>Women Empowerment in India NGO Financial Access Guide 2026–27</em> (verified 11 Dec 2026). Always confirm amounts, deadlines and eligibility on the official portal linked to each scheme.</p>
          <Link to="/schemes" className="bg-[#673AB7] text-white font-bold py-3 px-8 rounded-lg hover:bg-purple-800 transition-all">Explore Schemes</Link>
        </section>
      </div>
    </div>
  );
}