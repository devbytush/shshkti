import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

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
  const { t } = useLanguage();

  return (
    <main id="main" className="wrap py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-[clamp(30px,4.2vw,46px)] font-extrabold text-[var(--plum9)] mb-4">
          {t('Skills & Entrepreneurship')}
        </h1>
        <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl mx-auto">
          {t('Turning a degree or a skill into independent income — training, self-help groups, and women-led business support.')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
        {programs.map((p, idx) => (
          <article key={p.name} className={`sh-card flex flex-col justify-between ${idx % 2 === 1 ? 'is-gold-accent' : ''}`}>
            <div>
              <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-2">{t(p.name)}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">{p.offers}</p>
            </div>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--safe)] font-bold hover:underline text-sm"
            >
              {t('Official portal →')} <ExternalLink size={14} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <section className="sh-path text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">{t('Learning Resources & First Steps')}</h2>
        <p className="sh-path-sub max-w-2xl mx-auto mb-7 text-base">
          {t('Start small: join a local SHG, complete a free Skill India course, and prepare a simple project report before approaching a bank. Always compare EMI burden — a loan must be repaid.')}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/schemes" className="sh-btn sh-btn-gold text-sm">{t('Browse All Schemes')}</Link>
          <Link to="/finance" className="sh-btn sh-btn-ghost text-sm">{t('Try the EMI Calculator')}</Link>
        </div>
      </section>
    </main>
  );
}
