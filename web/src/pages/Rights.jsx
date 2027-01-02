import { Phone, ShieldAlert } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const rights = [
  {
    title: 'Protection against domestic violence',
    law: 'Protection of Women from Domestic Violence Act 2005',
    description: 'You can get protection orders, residence orders, monetary relief, and custody orders. Help is available through 181 and One Stop Centres.',
    helpline: '112, 181',
  },
  {
    title: 'Workplace sexual harassment (POSH)',
    law: 'Sexual Harassment of Women at Workplace Act 2013 (POSH)',
    description: 'Every workplace with 10+ employees must have an Internal Committee. Smaller workplaces use the Local Committee in each district. You can also complain through the SHe-Box portal.',
    helpline: 'SHe-Box, 181',
  },
  {
    title: 'Legal aid',
    law: 'Legal Services Authorities Act',
    description: 'Every woman is entitled to free legal aid through District Legal Services Authorities (DLSA). Call NALSA helpline 15100 for help.',
    helpline: '15100',
  },
  {
    title: 'Maternity benefits',
    law: 'Code on Social Security 2020 (from 21 Nov 2025)',
    description: 'Paid maternity leave up to 26 weeks (up to 8 before delivery) if you worked 80+ days in the last 12 months. Crèche facility is required where 50+ employees work.',
    helpline: 'Labour department',
  },
  {
    title: 'Equal pay and equal opportunity',
    law: 'Code on Wages 2019',
    description: 'Equal pay for equal work is guaranteed. Discrimination in recruitment and wages based on gender is prohibited.',
    helpline: 'Labour helpline 14408 (PMMVY/POSHAN queries also listed)',
  },
  {
    title: 'Right against dowry',
    law: 'Dowry Prohibition Act',
    description: 'Giving, taking or demanding dowry is an offence. You can report it to the police or help desks.',
    helpline: '112, 181',
  },
  {
    title: 'Inheritance rights',
    law: 'Hindu Succession Act (amended 2005)',
    description: 'Daughters have equal coparcenary rights by birth in Hindu Undivided Family property.',
    helpline: '15100 (free legal aid)',
  },
  {
    title: 'Cyber safety',
    law: 'Report online fraud and harassment',
    description: 'Report cyber fraud to 1930 or cybercrime.gov.in. Never share OTPs, PINs or passwords with anyone.',
    helpline: '1930',
  },
];

const helplines = [
  { number: '112', use: 'Emergency (police, fire, ambulance)', note: 'Dial first if in danger now.' },
  { number: '181', use: 'Women Helpline (Mission Shakti)', note: 'Violence, abandonment, shelter, One Stop Centre referral.' },
  { number: '1098', use: 'Child Helpline', note: 'Children in danger, child marriage, child labour.' },
  { number: '15100', use: 'NALSA free legal aid', note: 'Free legal services via DLSA for all women.' },
  { number: '1930', use: 'Cyber crime helpline', note: 'Report online fraud quickly.' },
  { number: '14408 / 1515', purpose: 'PMMVY / POSHAN queries', note: 'Confirm on pmmvy.wcd.gov.in.' },
];

export default function Rights() {
  const { t } = useLanguage();

  return (
    <main id="main" className="wrap py-8 md:py-12">
      <header className="sh-page-hero flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="mb-0">{t('Know Your Rights')}</h1>
        <div className="flex gap-2.5 flex-wrap shrink-0">
          <a className="sh-btn sh-btn-gold text-sm min-h-[44px]" href="tel:112">
            <Phone size={15} aria-hidden="true" /> 112
          </a>
          <a className="sh-btn sh-btn-ghost text-sm min-h-[44px]" href="tel:181">
            <Phone size={15} aria-hidden="true" /> 181
          </a>
        </div>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-5 text-center">
          {t('Your Legal Protections')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {rights.map((right, idx) => (
            <article key={right.title} className={`sh-card h-full flex flex-col min-w-0 ${idx % 2 === 1 ? 'is-gold-accent' : ''}`}>
              <span className="sh-kind-pill mb-2.5 self-start">{right.law}</span>
              <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-2">{t(right.title)}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">{right.description}</p>
              <p className="mt-auto pt-3 border-t border-[var(--line)] text-sm font-bold text-[var(--safe)] flex items-center gap-1.5">
                <Phone size={15} className="shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">{t('Helpline:')} {right.helpline}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <Reveal className="mb-12">
        <section>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-5 text-center">
            {t('Emergency Helplines')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number.replace(/\s/g, '')}`}
                className="h-full min-h-[44px] bg-[#E6F4F1] border border-[#B7DDD6] rounded-[20px] p-5 flex items-start gap-4 hover:border-[var(--safe)] transition-colors min-w-0"
              >
                <div className="bg-[var(--safe)] text-white rounded-xl px-3 py-2 flex items-center justify-center font-extrabold text-sm shrink-0 tabular-nums">
                  {h.number.split(' ')[0]}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[#0B4F49]">{t(h.purpose || h.use)}</p>
                  <p className="text-sm text-[#27524D] mt-0.5 leading-relaxed">{t(h.note)}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-[var(--gold1)] rounded-[24px] p-6 sm:p-7 md:p-9 border border-[#E8A100]/45">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--plum9)] mb-4 flex items-center gap-2">
            <ShieldAlert size={22} className="text-[#8A5A00] shrink-0" aria-hidden="true" />
            {t('Scam Safety — 7 Rules for Every Family')}
          </h2>
          <ol className="space-y-2.5 text-[var(--ink)] list-decimal ml-5 sm:ml-6 text-sm md:text-base leading-relaxed">
            <li>No genuine scholarship charges a fee to apply, to be selected, or to receive money.</li>
            <li>Never share an OTP, PIN, card number or password. NGO staff must never ask for them.</li>
            <li>Use only official portals like scholarships.gov.in and myscheme.gov.in.</li>
            <li>Check the web address carefully (for example .gov.in or buddy4study.com).</li>
            <li>A loan agent who guarantees sanction is a red flag.</li>
            <li>Report fraud to 1930.</li>
            <li>Keep copies of every receipt, application ID and email.</li>
          </ol>
        </section>
      </Reveal>
    </main>
  );
}
