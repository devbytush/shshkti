import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { lifeStages } from '../data/lifeStages';
import JourneyTimeline from './JourneyTimeline';

/**
 * "Her Journey, Her Growth" section: alternating scroll-triggered life-stage
 * timeline cards with natural vertical scrolling.
 */
export default function WomanJourney() {
  const sectionRef = useRef(null);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (location.hash === '#life-stages' && sectionRef.current) {
      sectionRef.current.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }, [location.hash, shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="life-stages"
      className="life-journey-section relative overflow-x-hidden bg-[#FAF7F2] py-20 md:py-28 border-y border-[#EDE7F6]"
      aria-labelledby="her-journey-heading"
    >
      {/* Subtle warm editorial background accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full bg-[#E7C2ED]/25 blur-3xl" />
        <div className="absolute bottom-10 right-0 w-[420px] h-[320px] rounded-full bg-[#E59BD5]/15 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 md:mb-20"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE7F6] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#673AB7] mb-4">
            <Sparkles size={13} className="text-[#A45EAF]" />
            Woman&apos;s Age Journey
          </span>

          <h2
            id="her-journey-heading"
            className="life-journey-title text-4xl sm:text-5xl md:text-[54px] font-bold text-[#252328] leading-tight mb-4"
          >
            Her Journey, Her Growth
          </h2>

          <p className="text-base sm:text-lg text-[#5E5A63] leading-relaxed">
            Every stage of her life brings new opportunities, possibilities and independence.
          </p>
        </motion.div>

        {/* Alternating Vertical Timeline & Cards */}
        <JourneyTimeline stages={lifeStages} shouldReduceMotion={shouldReduceMotion} />

        {/* Verification note matching existing Shshkti footer/guidance */}
        <p className="text-center text-xs text-[#747078] mt-14 max-w-2xl mx-auto">
          Schemes, scholarships, and benefits shown are based on the Shshkti Financial Access Guide 2026–27. Always confirm current eligibility and deadlines on official portals before applying.
        </p>
      </div>
    </section>
  );
}
