import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Calculator,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Heart,
  Landmark,
  Layers,
  MapPin,
  Phone,
  Shield,
} from 'lucide-react';
import WomanJourney from '../components/WomanJourney';
import Hero from '../components/Hero';
import { ClipReveal, CountUp, EASE_OUT, Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const MotionLink = motion(Link);

// Non-uniform wave delays (30-50ms steps) so the bento grid feels organic
const NEED_DELAYS = [0, 0.045, 0.08, 0.125, 0.155, 0.2];

const PLATFORM_STATS = [
  { value: '831', label: 'Schemes & scholarships', Icon: Layers, bg: 'var(--plum1)', color: 'var(--plum6)' },
  { value: '762', label: 'Official links', Icon: ExternalLink, bg: 'var(--gold1)', color: '#8A5A00' },
  { value: '34', label: 'States & UTs', Icon: MapPin, bg: '#D9F0EC', color: 'var(--safe)' },
  { value: '570+', label: 'Women-focused', Icon: CheckCircle2, bg: '#FCE4EC', color: 'var(--rose)' },
];

const NEED_CARDS = [
  {
    title: 'Government schemes',
    desc: 'Central and state benefits',
    count: '568',
    to: '/schemes',
    Icon: Landmark,
  },
  {
    title: 'Scholarships',
    desc: 'School to research',
    count: '258',
    to: '/scholarships',
    Icon: GraduationCap,
  },
  {
    title: 'Rights and protection',
    desc: 'Laws, helplines, legal aid',
    count: '44',
    to: '/rights',
    Icon: Shield,
  },
  {
    title: 'Money tools',
    desc: 'Savings and EMI calculators',
    count: '2',
    to: '/finance',
    Icon: Calculator,
  },
  {
    title: 'Health and wellness',
    desc: 'Care, nutrition, mental health',
    count: '91',
    to: '/health',
    Icon: Heart,
  },
  {
    title: 'Skills and business',
    desc: 'Training, funding, mentors',
    count: '125',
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
  const reduced = useReducedMotion();

  return (
    <main id="main">
      <Hero />

      {/* Verified dataset snapshot strip */}
      <section className="wrap pt-8 md:pt-10" aria-label={t('Platform snapshot')}>
        <div className="sh-stats-strip">
          {PLATFORM_STATS.map(({ value, label, Icon, bg, color }, idx) => (
            <Reveal
              key={label}
              className="sh-stat-item"
              delay={idx * 0.045}
              y={14}
              duration={0.48}
            >
              <span className="sh-stat-icon" style={{ background: bg, color }}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="sh-stat-value">
                  <CountUp value={value} delay={idx * 0.06} />
                </p>
                <p className="sh-stat-label">{t(label)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Browse by need — Bento Grid */}
      <section className="py-14 md:py-18">
        <div className="wrap">
          <Reveal className="mb-7" y={14}>
            <h2 className="text-[clamp(30px,4.2vw,46px)] font-extrabold tracking-tight">
              {t('Browse by need')}
            </h2>
          </Reveal>

          <div className="sh-cats">
            {NEED_CARDS.map((card, idx) => (
              <MotionLink
                key={card.title}
                to={card.to}
                className="sh-cat"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.48,
                  delay: NEED_DELAYS[idx] ?? idx * 0.04,
                  ease: EASE_OUT,
                }}
              >
                <div className="flex items-start justify-between gap-3 pr-12">
                  <span className="sh-tile">
                    <card.Icon size={24} strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <span className="sh-cat-count mb-2">{card.count}</span>
                  <h3>{t(card.title)}</h3>
                  <p>{t(card.desc)}</p>
                </div>
                <ArrowRight size={20} className="sh-go" aria-hidden="true" />
              </MotionLink>
            ))}
          </div>
        </div>
      </section>

      {/* Support at every stage of life — Dark Berry Path */}
      <section className="pb-16">
        <div className="wrap">
          <Reveal className="sh-path" y={18} duration={0.56}>
            <div className="mb-8">
              <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">
                {t('Support at every stage of life')}
              </h2>
            </div>
            <ol className="sh-stages">
              {QUICK_STAGES.map((stage, idx) => (
                <li key={stage.title}>
                  <motion.span
                    className="sh-dot"
                    initial={reduced ? false : { opacity: 0, scale: 0.72 }}
                    whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: 0.1 + idx * 0.075,
                      ease: EASE_OUT,
                    }}
                  >
                    <stage.Icon size={20} aria-hidden="true" />
                  </motion.span>
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.44,
                      delay: 0.14 + idx * 0.075,
                      ease: EASE_OUT,
                    }}
                  >
                    <h3>{t(stage.title)}</h3>
                    <p>{t(stage.desc)}</p>
                    <Link to={stage.to}>{t('Explore this stage')}</Link>
                  </motion.div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Full 7-stage interactive timeline */}
      <WomanJourney />

      {/* About Shshkti */}
      <section className="py-16 bg-[var(--plum0)] border-b border-[var(--line)]">
        <div className="wrap">
          <div className="bg-white rounded-[28px] border-[1.5px] border-[var(--line)] p-6 md:p-10 shadow-[var(--shadow-sm)] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <ClipReveal
              direction="right"
              duration={0.74}
              className="h-[260px] md:h-[300px] overflow-hidden rounded-[22px] border border-[var(--line)] shadow-[0_14px_30px_rgba(59,10,36,0.1)]"
            >
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80"
                alt="A woman looking toward the future"
                loading="lazy"
                className="w-full h-full object-cover object-[center_35%]"
              />
            </ClipReveal>
            <Reveal delay={0.1} y={16} duration={0.54}>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3">{t('Who are we?')}</h2>
              <p className="text-[var(--muted)] text-base md:text-lg leading-relaxed max-w-lg mb-7">
                {t('Shshkti brings education, opportunity, and practical support together so every woman can shape a brighter future.')}
              </p>
              <Link to="/about" className="sh-btn sh-btn-primary">
                {t('About us')} <ArrowRight size={17} className="sh-ico-arrow" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Emergency Helpline Safety Banner */}
      <section className="wrap py-12 md:py-16">
        <Reveal className="sh-safety" y={14} duration={0.48} role="region" aria-labelledby="safety-heading">
          <span className="sh-safety-tile">
            <Shield size={22} aria-hidden="true" />
          </span>
          <h2 id="safety-heading" className="font-display font-extrabold">
            {t('In danger? Call now')}
          </h2>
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
        </Reveal>
      </section>
    </main>
  );
}
