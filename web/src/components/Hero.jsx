import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, GraduationCap, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { states } from '../data/schemes';

const HERO_EASE = [0.23, 1, 0.32, 1];
const MotionLink = motion(Link);

const ROLES = [
  { value: 'student', label: 'A student', age: '19-25' },
  { value: 'work', label: 'Looking for work', age: '26-40' },
  { value: 'business', label: 'Starting a business', age: '26-40' },
  { value: 'homemaker', label: 'A homemaker', age: '26-40' },
  { value: 'senior', label: 'A senior citizen', age: '60+' },
];

const NEEDS = [
  { value: 'education', label: 'Education costs' },
  { value: 'finance', label: 'A loan or savings' },
  { value: 'health', label: 'Health' },
  { value: 'skills', label: 'Skills and jobs' },
  { value: 'rights', label: 'Legal aid and rights' },
];

const HERO_TOPICS = [
  { to: '/scholarships', label: 'Scholarships' },
  { to: '/education', label: 'Education loans' },
  { to: '/rights', label: 'Helplines' },
  { to: '/schemes?category=Health%2C+Maternity+%26+Nutrition', label: 'Maternity benefits' },
  { to: '/entrepreneurship', label: 'Skill training' },
];

export default function Hero() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [searchTerm, setSearchTerm] = useState('');
  const [role, setRole] = useState('student');
  const [need, setNeed] = useState('education');
  const [selectedState, setSelectedState] = useState('All India');

  const noMotion = Boolean(shouldReduceMotion);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) {
      navigate('/schemes');
      return;
    }
    if (/scholarship|fellowship|pragati|merit|kanya|post-?matric|pre-?matric/i.test(q)) {
      navigate(`/scholarships?q=${encodeURIComponent(q)}`);
    } else {
      navigate(`/schemes?q=${encodeURIComponent(q)}`);
    }
  };

  const handleFinderSubmit = (e) => {
    e.preventDefault();
    const roleMeta = ROLES.find((r) => r.value === role);
    const params = new URLSearchParams();
    if (selectedState && selectedState !== 'All India') {
      params.set('state', selectedState);
    }

    if (need === 'education') {
      if (role === 'student') params.set('stage', 'Undergraduate');
      const qs = params.toString();
      navigate(qs ? `/scholarships?${qs}` : '/scholarships');
      return;
    }
    if (need === 'rights') {
      navigate('/rights');
      return;
    }
    if (need === 'finance') {
      params.set('tab', 'loans');
    } else if (need === 'health') {
      params.set('category', 'Health, Maternity & Nutrition');
    } else if (need === 'skills') {
      params.set('category', 'Entrepreneurship & Employment');
    }
    if (roleMeta?.age && need !== 'finance') {
      params.set('age', roleMeta.age);
    }
    const qs = params.toString();
    navigate(qs ? `/schemes?${qs}` : '/schemes');
  };

  return (
    <section className="sh-hero">
      <div className="wrap sh-hero-grid">
        <div>
          <motion.h1
            initial={noMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.42, ease: HERO_EASE }}
          >
            {t('Schemes, scholarships and rights for ')}
            <span className="sh-hl">
              {t('every woman')}
              <motion.span
                className="sh-hl-line"
                aria-hidden="true"
                initial={noMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.14, ease: HERO_EASE }}
              />
            </span>
          </motion.h1>

          <motion.form
            className="sh-hero-search mt-6"
            onSubmit={handleHeroSearch}
            role="search"
            initial={noMotion ? false : { opacity: 0.88, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: HERO_EASE }}
          >
            <label className="sr-only" htmlFor="hero-search-input">{t('Search')}</label>
            <input
              id="hero-search-input"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('Search schemes & rights')}
            />
            <button type="submit" className="sh-btn sh-btn-gold">
              {t('Search')}
            </button>
          </motion.form>

          <div className="sh-topics">
            {HERO_TOPICS.map((topic, idx) => (
              <MotionLink
                key={topic.to}
                to={topic.to}
                initial={noMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.1 + idx * 0.035, ease: HERO_EASE }}
                whileHover={noMotion ? undefined : { y: -2 }}
                whileTap={noMotion ? undefined : { scale: 0.96 }}
              >
                {t(topic.label)}
              </MotionLink>
            ))}
          </div>
        </div>

        <div className="sh-art">
          <motion.svg
            className="sh-mandala"
            viewBox="-260 -260 520 520"
            aria-hidden="true"
            initial={noMotion ? false : { opacity: 0.65, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
          >
            <g className="sh-m1" fill="rgba(255,255,255,.025)" stroke="rgba(255,214,130,.24)" strokeWidth="1.1">
              {Array.from({ length: 16 }, (_, idx) => (
                <path key={idx} transform={`rotate(${idx * 22.5})`} d="M0 0C-46 -75 -46 -188 0 -250C46 -188 46 -75 0 0Z" />
              ))}
            </g>
            <g className="sh-m2" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="0.9">
              {Array.from({ length: 8 }, (_, idx) => (
                <path key={idx} transform={`rotate(${22.5 + idx * 45})`} d="M0 0C-40 -57 -40 -142 0 -190C40 -142 40 -57 0 0Z" />
              ))}
            </g>
            <circle r="158" fill="none" stroke="rgba(255,214,130,.2)" strokeDasharray="2 7" strokeLinecap="round" />
          </motion.svg>

          <div className="sh-portrait-wrap">
            <motion.div
              className="sh-portrait-frame"
              initial={noMotion ? false : { clipPath: 'inset(24% 0% 0% 0% round 200px 200px 28px 28px)' }}
              animate={{
                clipPath: 'inset(0% 0% 0% 0% round 200px 200px 28px 28px)',
                transitionEnd: { clipPath: 'none' },
              }}
              transition={{ duration: 0.54, ease: HERO_EASE }}
            >
              <motion.div
                className="sh-portrait-media"
                initial={noMotion ? false : { scale: 1.04 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.56, ease: HERO_EASE }}
              >
                <img
                  src="/images/hero-women.jpg"
                  alt="Three confident Indian women across generations — a student, a working professional, and a senior woman — smiling together"
                  fetchPriority="high"
                  decoding="sync"
                  className="sh-portrait-img"
                />
              </motion.div>
              <div className="sh-portrait-scrim" aria-hidden="true" />
            </motion.div>

            <MotionLink
              to="/scholarships"
              className="sh-hero-chip is-top"
              initial={noMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.36, delay: 0.18, ease: HERO_EASE }}
              whileHover={noMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={noMotion ? undefined : { scale: 0.96 }}
            >
              <span className="sh-hero-chip-icon is-gold">
                <GraduationCap size={17} aria-hidden="true" />
              </span>
              <span className="sh-hero-chip-text">
                <strong>{t('258+ Scholarships')}</strong>
              </span>
            </MotionLink>

            <motion.a
              href="tel:181"
              className="sh-hero-chip is-bottom"
              initial={noMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.34, delay: 0.24, ease: HERO_EASE }}
              whileHover={noMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={noMotion ? undefined : { scale: 0.96 }}
            >
              <span className="sh-hero-chip-icon is-teal">
                <Phone size={16} aria-hidden="true" />
              </span>
              <span className="sh-hero-chip-text">
                <strong>{t('181 Helpline')}</strong>
              </span>
            </motion.a>
          </div>
        </div>
      </div>

      <motion.div
        className="wrap sh-finder-wrap"
        initial={noMotion ? false : { opacity: 0.9, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.14, ease: HERO_EASE }}
      >
        <form className="sh-finder" aria-label={t('Filter support')} onSubmit={handleFinderSubmit}>
          <div className="sh-field">
            <label htmlFor="f-role">{t('I am')}</label>
            <select id="f-role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{t(r.label)}</option>
              ))}
            </select>
          </div>
          <div className="sh-field">
            <label htmlFor="f-need">{t('Need')}</label>
            <select id="f-need" value={need} onChange={(e) => setNeed(e.target.value)}>
              {NEEDS.map((n) => (
                <option key={n.value} value={n.value}>{t(n.label)}</option>
              ))}
            </select>
          </div>
          <div className="sh-field">
            <label htmlFor="f-state">{t('State')}</label>
            <select id="f-state" value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
              {states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="sh-btn sh-btn-primary">
            {t('Show matches')} <ArrowRight size={18} className="sh-ico-arrow" aria-hidden="true" />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
