import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Reveal } from '../components/Reveal';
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
    <main id="main" className="wrap py-8 md:py-12">
      <header className="sh-page-hero">
        <h1 className="mb-0">{t('Skills & Entrepreneurship')}</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch mb-12">
        {programs.map((p, idx) => (
          <article key={p.name} className={`sh-card h-full flex flex-col min-w-0 ${idx % 2 === 1 ? 'is-gold-accent' : ''}`}>
            <div>
              <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-2">{t(p.name)}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">{p.offers}</p>
            </div>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-3 border-t border-[var(--line)] inline-flex items-center gap-1.5 text-[var(--safe)] font-bold hover:underline text-sm min-h-[44px] self-start"
            >
              {t('Official portal →')} <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <Reveal>
        <section className="sh-path text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-4">{t('Learning Resources & First Steps')}</h2>
          <p className="sh-path-sub max-w-2xl mx-auto mb-7 text-base leading-relaxed">
            {t('Start small: join a local SHG, complete a free Skill India course, and prepare a simple project report before approaching a bank. Always compare EMI burden — a loan must be repaid.')}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/schemes" className="sh-btn sh-btn-gold text-sm min-h-[44px]">{t('Browse All Schemes')}</Link>
            <Link to="/finance" className="sh-btn sh-btn-ghost text-sm min-h-[44px]">{t('Try the EMI Calculator')}</Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
