import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function JourneyCard({ stage, index, isLeft, shouldReduceMotion }) {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  const motionProps = shouldReduceMotion
    ? { initial: false }
    : {
        initial: {
          opacity: 0,
          x: isLeft ? -48 : 48,
          scale: 0.97,
        },
        whileInView: {
          opacity: 1,
          x: 0,
          scale: 1,
        },
        viewport: {
          once: true,
          amount: index === 0 ? 0.1 : 0.18,
        },
        transition: {
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return (
    <motion.article
      {...motionProps}
      className="group relative bg-white rounded-[20px] overflow-hidden border-[1.5px] border-[var(--line)] shadow-[0_12px_30px_-14px_rgba(59,10,36,0.14)] hover:-translate-y-1 hover:border-[var(--plum6)] hover:shadow-[0_20px_42px_-14px_rgba(122,27,73,0.2)] transition-all duration-300"
    >
      <div className="relative h-48 sm:h-52 overflow-hidden bg-gradient-to-br from-[#3B0A24] via-[#7A1B49] to-[#B02A63]">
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
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(59, 10, 36, 0.78) 0%, rgba(59, 10, 36, 0.18) 55%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center justify-center rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-black tracking-wider text-[var(--plum9)] shadow-sm">
            {t('STAGE {number}', { number: stage.number })}
          </span>
          <span className="inline-flex items-center rounded-full bg-[var(--gold)] px-3.5 py-1 text-xs font-extrabold text-[var(--plum9)] shadow-sm">
            {t('Age: {age}', { age: t(stage.ageRange) })}
          </span>
        </div>

        <p className="absolute bottom-3.5 left-5 right-5 text-xs font-bold uppercase tracking-widest text-[#FFF1CC]">
          {t(stage.tagline)}
        </p>
      </div>

      <div className="p-6 sm:p-7">
        <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--plum9)] leading-snug mb-2.5">
          {t(stage.title)}
        </h3>

        <p className="text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed mb-5">
          {t(stage.description)}
        </p>

        <div className="rounded-[14px] bg-[var(--plum0)] border border-[var(--line)] p-4 mb-6">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--plum6)] mb-2.5">
            {t('Key Focus & Opportunities')}
          </p>
          <ul className="space-y-2">
            {stage.focus.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                <CheckCircle2
                  size={16}
                  className="text-[var(--plum6)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          to={`/life-stage/${stage.id}`}
          className="sh-btn sh-btn-primary w-full sm:w-auto text-sm"
        >
          <span>{t('Explore Opportunities')}</span>
          <ArrowRight size={16} className="sh-ico-arrow" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
