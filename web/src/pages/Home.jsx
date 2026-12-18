import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Calculator,
  GraduationCap,
  Heart,
  Landmark,
  Phone,
  Shield,
} from 'lucide-react';
import WomanJourney from '../components/WomanJourney';
import Hero from '../components/Hero';
import { useLanguage } from '../context/LanguageContext';

const NEED_CARDS = [
  {
    title: 'Government schemes',
    desc: 'Central and state benefits',
    to: '/schemes',
    Icon: Landmark,
  },
  {
    title: 'Scholarships',
    desc: 'School to research',
    to: '/scholarships',
    Icon: GraduationCap,
  },
  {
    title: 'Rights and protection',
    desc: 'Laws, helplines, legal aid',
    to: '/rights',
    Icon: Shield,
  },
  {
    title: 'Money tools',
    desc: 'Savings and EMI calculators',
    to: '/finance',
    Icon: Calculator,
  },
  {
    title: 'Health and wellness',
    desc: 'Care, nutrition, mental health',
    to: '/health',
    Icon: Heart,
  },
  {
    title: 'Skills and business',
    desc: 'Training, funding, mentors',
    to: '/entrepreneurship',
    Icon: Briefcase,
  },
];

const QUICK_STAGES = [
  {
    title: 'Studying',
    desc: 'Scholarships, fee support, education loans',
    to: '/life-stage/higher-education',
    Icon: GraduationCap,
  },
  {
    title: 'Working',
    desc: 'Skill training, fellowships, workplace rights',
    to: '/life-stage/career-independence',
    Icon: Briefcase,
  },
  {
    title: 'Family and home',
    desc: 'Maternity, child and household benefits',
    to: '/life-stage/family-leadership',
    Icon: Heart,
  },
  {
    title: 'Later life',
    desc: 'Pensions, savings, health cover',
    to: '/life-stage/senior-years',
    Icon: Landmark,
  },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <main id="main">
      <Hero />

      {/* Browse by need — Bento Grid */}
      <section className="py-16 md:py-20">
        <div className="wrap">
          <div className="flex justify-between items-end gap-4 mb-7 flex-wrap">
            <div>
              <h2 className="text-[clamp(30px,4.2vw,46px)] font-extrabold tracking-tight">
                {t('Browse by need')}
              </h2>
              <p className="text-[var(--muted)] text-lg max-w-[56ch] mt-1.5">
                {t('Six places to start. Each one lists official programmes with who can apply and how.')}
              </p>
            </div>
          </div>

          <div className="sh-cats">
            {NEED_CARDS.map((card) => (
              <Link key={card.title} to={card.to} className="sh-cat">
                <span className="sh-tile">
                  <card.Icon size={24} strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h3>{t(card.title)}</h3>
                  <p>{t(card.desc)}</p>
                </div>
                <ArrowRight size={20} className="sh-go" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Support at every stage of life — Dark Berry Path */}
      <section className="pb-16">
        <div className="wrap">
          <div className="sh-path">
            <div className="mb-8">
              <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">
                {t('Support at every stage of life')}
              </h2>
              <p className="sh-path-sub text-lg max-w-[56ch] mt-1.5">
                {t('Pick where you are. We show what usually applies next.')}
              </p>
            </div>
            <ol className="sh-stages">
              {QUICK_STAGES.map((stage) => (
                <li key={stage.title}>
                  <span className="sh-dot">
                    <stage.Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{t(stage.title)}</h3>
                    <p>{t(stage.desc)}</p>
                    <Link to={stage.to}>{t('Explore this stage')}</Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Full 7-stage interactive timeline */}
      <WomanJourney />

      {/* About Shshkti */}
      <section className="py-16 bg-[var(--plum0)] border-b border-[var(--line)]">
        <div className="wrap grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="h-[280px] overflow-hidden rounded-[24px] border border-[var(--line)] shadow-[0_14px_30px_rgba(59,10,36,0.08)]">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80"
              alt="A woman looking toward the future"
              className="w-full h-full object-cover object-[center_35%]"
            />
          </div>
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--plum6)] mb-2">
              {t('ABOUT SHSHKTI')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">{t('Who are we?')}</h2>
            <p className="text-[var(--muted)] text-base md:text-lg leading-relaxed max-w-lg mb-6">
              {t('Shshkti brings education, opportunity, and practical support together so every woman can shape a brighter future.')}
            </p>
            <Link to="/about" className="sh-btn sh-btn-primary">
              {t('Learn more about us')} <ArrowRight size={17} className="sh-ico-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Helpline Safety Banner */}
      <section className="wrap py-12 md:py-16">
        <div className="sh-safety" role="region" aria-labelledby="safety-heading">
          <span className="sh-safety-tile">
            <Shield size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 id="safety-heading" className="font-display font-extrabold">
              {t('If you are in danger, call now')}
            </h2>
            <p className="text-sm md:text-base mt-1">
              {t('Helplines are free and available at any hour. Use the numbers from the Rights and help page.')}
            </p>
          </div>
          <div className="ml-auto flex gap-2.5 flex-wrap">
            <a className="sh-btn-safe" href="tel:112">
              <Phone size={17} aria-hidden="true" /> 112
            </a>
            <a className="sh-btn-safe" href="tel:181">
              <Phone size={17} aria-hidden="true" /> 181
            </a>
            <Link to="/rights" className="sh-btn sh-btn-ghost">
              {t('Rights and help')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
