import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { lifeStages } from '../data/lifeStages';
import JourneyTimeline from './JourneyTimeline';
import { useLanguage } from '../context/LanguageContext';

export default function WomanJourney() {
  const sectionRef = useRef(null);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();

  useEffect(() => {
    if (location.hash === '#life-stages' && sectionRef.current) {
      sectionRef.current.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [location.hash, shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="life-stages"
      className="life-journey-section relative overflow-x-clip bg-[var(--page)] py-16 md:py-24 border-y border-[var(--line)]"
      aria-labelledby="her-journey-heading"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full bg-[var(--plum1)]/60 blur-3xl" />
        <div className="absolute bottom-10 right-0 w-[420px] h-[320px] rounded-full bg-[var(--gold1)]/50 blur-3xl" />
      </div>

      <div className="relative z-10 wrap">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 md:mb-18"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--plum1)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[var(--plum7)] mb-4">
            <Sparkles size={13} className="text-[var(--plum6)]" />
            {t("Woman's Age Journey")}
          </span>

          <h2
            id="her-journey-heading"
            className="text-3xl sm:text-5xl font-extrabold text-[var(--plum9)] leading-tight mb-4"
          >
            {t('Her Journey, Her Growth')}
          </h2>

          <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
            {t('Every stage of her life brings new opportunities, possibilities and independence.')}
          </p>
        </motion.div>

        <JourneyTimeline stages={lifeStages} shouldReduceMotion={shouldReduceMotion} />

        <p className="text-center text-xs text-[var(--muted)] mt-14 max-w-2xl mx-auto">
          {t('Schemes, scholarships, and benefits shown are based on the Shshkti Financial Access Guide 2026–27. Always confirm current eligibility and deadlines on official portals before applying.')}
        </p>
      </div>
    </section>
  );
}
