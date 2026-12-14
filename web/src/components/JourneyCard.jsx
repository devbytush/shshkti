import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * Reusable editorial life-stage card with alternating left/right scroll-in animation
 * and an explicit "Explore Opportunities" button for navigation.
 */
export default function JourneyCard({ stage, index, isLeft, shouldReduceMotion }) {
  const [imgError, setImgError] = useState(false);

  const motionProps = shouldReduceMotion
    ? { initial: false }
    : {
        initial: {
          opacity: 0,
          x: isLeft ? -56 : 56,
          scale: 0.96
        },
        whileInView: {
          opacity: 1,
          x: 0,
          scale: 1
        },
        viewport: {
          once: true,
          amount: index === 0 ? 0.1 : 0.18
        },
        transition: {
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1]
        }
      };

  return (
    <motion.article
      {...motionProps}
      className="group relative bg-white rounded-3xl overflow-hidden border border-[#E7C2ED]/75 shadow-[0_10px_30px_-12px_rgba(103,58,183,0.14)] hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-14px_rgba(103,58,183,0.24)] transition-all duration-300"
    >
      {/* Card Image Header */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-gradient-to-br from-[#EDE7F6] via-[#F7ECFA] to-[#FCE4EC]">
        {!imgError && (
          <img
            src={stage.image}
            alt={stage.imageAlt}
            loading={index === 0 ? 'eager' : 'lazy'}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#252328]/60 via-[#252328]/10 to-transparent"
          aria-hidden="true"
        />

        {/* Floating Stage Number & Age Range Pills */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center justify-center rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-black tracking-wider text-[#673AB7] shadow-sm">
            STAGE {stage.number}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#E59BD5]/95 backdrop-blur-sm px-3.5 py-1 text-xs font-extrabold text-white shadow-sm">
            Age: {stage.ageRange}
          </span>
        </div>

        <p className="absolute bottom-3.5 left-5 right-5 text-xs font-bold uppercase tracking-widest text-[#F7ECFA]">
          {stage.tagline}
        </p>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#252328] leading-snug">
            {stage.title}
          </h3>
        </div>

        <p className="text-sm sm:text-[15px] text-[#5E5A63] leading-relaxed mb-5">
          {stage.description}
        </p>

        {/* Key Opportunities Focus List */}
        <div className="rounded-2xl bg-[#FAF7F2] border border-[#EDE7F6] p-4 mb-6">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#A45EAF] mb-2.5">
            Key Focus &amp; Opportunities
          </p>
          <ul className="space-y-2">
            {stage.focus.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#252328]">
                <CheckCircle2
                  size={16}
                  className="text-[#673AB7] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dedicated Action Button */}
        <Link
          to={`/life-stage/${stage.id}`}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#673AB7] px-5 py-3 text-sm font-bold text-white shadow-sm group-hover:bg-[#5E35B1] group-hover:shadow-md transition-all duration-200 focus-visible:outline-[#673AB7]"
        >
          <span>Explore Opportunities</span>
          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
