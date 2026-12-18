import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import JourneyCard from './JourneyCard';
import { useLanguage } from '../context/LanguageContext';

export default function JourneyTimeline({ stages, shouldReduceMotion }) {
  const timelineRef = useRef(null);
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.85'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={timelineRef} className="relative max-w-6xl mx-auto">
      <div
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-[3px] rounded-full bg-[var(--line)]"
        aria-hidden="true"
      >
        <motion.div
          style={{
            scaleY: shouldReduceMotion ? 1 : lineScaleY,
            transformOrigin: 'top',
          }}
          className="w-full h-full rounded-full bg-gradient-to-b from-[var(--gold)] via-[var(--plum6)] to-[var(--plum9)]"
        />
      </div>

      <div className="space-y-8 md:space-y-14">
        {stages.map((stage, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={stage.id}
              className="relative grid grid-cols-1 md:grid-cols-2 md:gap-14 lg:gap-20 items-center"
            >
              <div
                className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center"
                aria-hidden="true"
              >
                <span
                  className={`absolute top-1/2 -translate-y-1/2 h-[2px] w-8 bg-[var(--line)] ${
                    isLeft ? 'right-full' : 'left-full'
                  }`}
                />
                <div className="w-11 h-11 rounded-full bg-[var(--gold)] border-[4px] border-[#FFF4F7] shadow-[0_0_0_2px_var(--plum6)] flex items-center justify-center">
                  <span className="text-xs font-black text-[var(--plum9)]">{stage.number}</span>
                </div>
              </div>

              <div className={isLeft ? 'md:col-start-1' : 'hidden md:flex md:col-start-1 justify-end pr-4'}>
                {isLeft ? (
                  <JourneyCard
                    stage={stage}
                    index={index}
                    isLeft={true}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ) : (
                  <div className="text-right max-w-xs">
                    <span className="inline-block rounded-full bg-[var(--plum1)] px-3.5 py-1 text-xs font-extrabold text-[var(--plum9)] mb-1.5">
                      {t(stage.ageRange)}
                    </span>
                    <p className="text-sm font-bold text-[var(--plum6)]">{t(stage.title)}</p>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{t(stage.tagline)}</p>
                  </div>
                )}
              </div>

              <div className={!isLeft ? 'md:col-start-2' : 'hidden md:flex md:col-start-2 justify-start pl-4'}>
                {!isLeft ? (
                  <JourneyCard
                    stage={stage}
                    index={index}
                    isLeft={false}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ) : (
                  <div className="text-left max-w-xs">
                    <span className="inline-block rounded-full bg-[var(--plum1)] px-3.5 py-1 text-xs font-extrabold text-[var(--plum9)] mb-1.5">
                      {t(stage.ageRange)}
                    </span>
                    <p className="text-sm font-bold text-[var(--plum6)]">{t(stage.title)}</p>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{t(stage.tagline)}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
