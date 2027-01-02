import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <main id="main" className="wrap py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <header className="sh-page-hero">
          <h1 className="mb-0">{t('About Shshkti')}</h1>
        </header>

        <section className="sh-card p-6 md:p-10 mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-4">
            {t('Our Mission & Vision')}
          </h2>
          <div className="space-y-4 text-[var(--ink)] leading-relaxed text-sm md:text-base">
            <p>Women's financial independence in India is built from many small, well-timed benefits across a lifetime: a birth certificate that unlocks a Sukanya Samriddhi account, a free school seat, a scholarship at 18, an education loan at 20, a business loan in the late twenties, maternity support, and a pension in old age.</p>
            <p>Each benefit has its own portal, rules and deadline. When one link is missed — usually because a family heard about it a week too late — the whole chain weakens, and the cost most often falls on the girl's education.</p>
            <p>Shshkti exists to close that information gap: timely, trusted, verified guidance in simple language, so every woman can Learn, Discover, Access and Grow.</p>
          </div>
        </section>

        <Reveal className="mb-8">
          <section className="bg-[var(--plum0)] border border-[var(--line)] rounded-[24px] p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-3">
              Women Empowerment Extension Outreach Project
            </h2>
            <p className="text-[var(--muted)] mb-6 text-sm md:text-base leading-relaxed">
              A college-led outreach initiative that connects campus volunteers with admitted but fee-strapped girl students and community women, using verified scheme information to unlock external funding.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              <div className="bg-white rounded-[18px] p-5 border border-[var(--line)] h-full flex flex-col min-w-0">
                <h3 className="font-bold text-[var(--plum9)] mb-2">Objectives</h3>
                <ul className="text-sm text-[var(--muted)] space-y-2 leading-relaxed">
                  <li>• Map schemes, CSR scholarships and loans across the female life cycle.</li>
                  <li>• Re-verify amounts, eligibility and deadlines; flag conflicts honestly.</li>
                  <li>• Protect families from fraud and over-borrowing.</li>
                </ul>
              </div>
              <div className="bg-white rounded-[18px] p-5 border border-[var(--line)] h-full flex flex-col min-w-0">
                <h3 className="font-bold text-[var(--plum9)] mb-2">Activities</h3>
                <ul className="text-sm text-[var(--muted)] space-y-2 leading-relaxed">
                  <li>• Help desks using deadline dashboards and document checklists.</li>
                  <li>• Application mentoring and verification follow-up.</li>
                  <li>• Financial literacy and anti-fraud drives.</li>
                </ul>
              </div>
              <div className="bg-white rounded-[18px] p-5 border border-[var(--line)] h-full flex flex-col min-w-0">
                <h3 className="font-bold text-[var(--plum9)] mb-2">Impact</h3>
                <ul className="text-sm text-[var(--muted)] space-y-2 leading-relaxed">
                  <li>• Scholarships and subsidies mobilised per beneficiary.</li>
                  <li>• Retention from first to final year and graduation.</li>
                  <li>• Transition to formal employment or enterprise.</li>
                </ul>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal className="mb-8">
          <section className="sh-card is-gold-accent p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-6">
              How Our 5-Stage Pipeline Works
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 items-stretch text-center">
              {[
                { stage: '1', title: 'Admission', desc: 'Girl receives college admission' },
                { stage: '2', title: 'Non-debt aid', desc: 'Scholarships first (HDFC, Kotak, Federal, Azim Premji, AICTE Pragati)' },
                { stage: '3', title: 'Concessional loans', desc: 'Bank education loans; 0.50% female concession where offered' },
                { stage: '4', title: 'State subsidies', desc: 'PM-Vidyalaxmi / CSIS interest subvention and credit guarantee' },
                { stage: '5', title: 'Outcome', desc: 'Lower cost, less dropout risk, graduation, job, independence' },
              ].map((s) => (
                <div key={s.stage} className="bg-[var(--plum0)] rounded-[16px] p-4 border border-[var(--line)] h-full flex flex-col items-center min-w-0 last:col-span-2 md:last:col-span-1">
                  <div className="w-10 h-10 bg-[var(--gold)] text-[var(--plum9)] rounded-full flex items-center justify-center font-extrabold mx-auto mb-3 shrink-0 tabular-nums">
                    {s.stage}
                  </div>
                  <h3 className="font-bold text-[var(--plum9)] mb-1 text-base">{s.title}</h3>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-[var(--muted)] mt-6 text-sm leading-relaxed">
              Governance principle: Shshkti acts only as an independent guidance and access facilitator. We do not guarantee any sanction, do not charge undisclosed fees, and never keep passwords, OTPs or banking credentials.
            </p>
          </section>
        </Reveal>

        <Reveal className="mb-8">
          <section className="sh-card p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-1">
              Created By
            </h2>
            <p className="text-sm font-semibold text-[var(--plum6)] mb-6">
              Delhi Technological University Students
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {[
                { name: 'Tushar', photo: '/images/team/tushar.jpg' },
                { name: 'Aditya Jha', photo: '/images/team/aditya.jpg' },
                { name: 'Himanshu Baghel', photo: '/images/team/himanshu.jpg' },
              ].map((member) => (
                <div
                  key={member.name}
                  className="bg-[var(--plum0)] rounded-[16px] p-5 border border-[var(--line)] text-center h-full flex flex-col items-center min-w-0"
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-20 h-20 rounded-full object-cover object-top mx-auto mb-3 border-2 border-[var(--gold)] shadow-sm shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-[var(--plum7)] text-[var(--gold)] font-display font-extrabold text-2xl flex items-center justify-center mx-auto mb-3 border-2 border-[var(--gold)]/40 shrink-0">
                      {member.name[0]}
                    </div>
                  )}
                  <p className="font-display font-bold text-lg text-[var(--plum9)]">{member.name}</p>
                  <p className="text-xs text-[var(--muted)] mt-0.5">Delhi Technological University</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="text-center">
            <p className="text-[var(--muted)] mb-6 text-sm md:text-base leading-relaxed">
              Content is based on the <em>Women Empowerment in India NGO Financial Access Guide 2026–27</em> (verified 11 Dec 2026). Always confirm amounts, deadlines and eligibility on the official portal linked to each scheme.
            </p>
            <Link to="/schemes" className="sh-btn sh-btn-primary min-h-[44px]">{t('Explore Schemes')}</Link>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
