import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import JourneyCard from './JourneyCard';

/**
 * Central vertical timeline container that arranges life-stage cards
 * alternately on the left and right on desktop, and as a single clean column on mobile.
 */
export default function JourneyTimeline({ stages, shouldReduceMotion }) {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.85']
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={timelineRef} className="relative max-w-6xl mx-auto">
      {/* Central vertical timeline track (Desktop only) */}
      <div
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-[3px] rounded-full bg-[#E7C2ED]/55"
        aria-hidden="true"
      >
        <motion.div
          style={{
            scaleY: shouldReduceMotion ? 1 : lineScaleY,
            transformOrigin: 'top'
          }}
          className="w-full h-full rounded-full bg-gradient-to-b from-[#E59BD5] via-[#673AB7] to-[#A45EAF]"
        />
      </div>

      {/* Alternating Life-Stage Rows */}
      <div className="space-y-8 md:space-y-14">
        {stages.map((stage, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={stage.id}
              className="relative grid grid-cols-1 md:grid-cols-2 md:gap-14 lg:gap-20 items-center"
            >
              {/* Central Timeline Circular Marker & Horizontal Stem (Desktop only) */}
              <div
                className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center"
                aria-hidden="true"
              >
                <span
                  className={`absolute top-1/2 -translate-y-1/2 h-[2px] w-8 bg-[#E7C2ED] ${
                    isLeft ? 'right-full' : 'left-full'
                  }`}
                />
                <div className="w-11 h-11 rounded-full bg-white border-[3px] border-[#673AB7] shadow-md flex items-center justify-center">
                  <span className="text-xs font-black text-[#673AB7]">{stage.number}</span>
                </div>
              </div>

              {/* Left Column */}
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
                    <span className="inline-block rounded-full bg-[#EDE7F6] px-3.5 py-1 text-xs font-extrabold text-[#673AB7] mb-1.5">
                      {stage.ageRange}
                    </span>
                    <p className="text-sm font-bold text-[#A45EAF]">{stage.title}</p>
                    <p className="text-xs text-[#747078] mt-0.5">{stage.tagline}</p>
                  </div>
                )}
              </div>

              {/* Right Column */}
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
                    <span className="inline-block rounded-full bg-[#EDE7F6] px-3.5 py-1 text-xs font-extrabold text-[#673AB7] mb-1.5">
                      {stage.ageRange}
                    </span>
                    <p className="text-sm font-bold text-[#A45EAF]">{stage.title}</p>
                    <p className="text-xs text-[#747078] mt-0.5">{stage.tagline}</p>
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
