import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { agePhases } from '../data/agePhases';
import TreeBranch from './TreeBranch';

/**
 * Botanical geometry for each of the 7 alternating branches in viewBox (0 0 1160 660).
 * Trunk flows bottom-to-top from (580, 626) to (580, 68).
 */
const BRANCH_GEOMETRIES = {
  'early-childhood': {
    origin: { x: 577, y: 548 },
    tip: { x: 374, y: 524 },
    strokeWidth: 8.5,
    mainPath: 'M 577 548 C 516 554, 444 536, 374 524',
    twigs: [
      { d: 'M 498 545 C 472 522, 444 510, 418 504', width: 3.5 },
      { d: 'M 442 536 C 418 552, 398 558, 380 556', width: 2.8 }
    ],
    leaves: [
      { x: 422, y: 504, rotate: -145, scale: 0.92, color: '#9ED096' },
      { x: 452, y: 514, rotate: -120, scale: 0.85, color: '#7CB37A' },
      { x: 392, y: 526, rotate: -165, scale: 1.0, color: '#9ED096' },
      { x: 384, y: 554, rotate: 155, scale: 0.88, color: '#B8DFB0' },
      { x: 416, y: 548, rotate: 140, scale: 0.8, color: '#7CB37A' },
      { x: 410, y: 506, rotate: 0, scale: 0.9, blossom: true }
    ],
    cardStyle: { right: '68.6%', top: '79%' },
    scrollWindow: [0.06, 0.21]
  },
  'school-years': {
    origin: { x: 581, y: 480 },
    tip: { x: 786, y: 454 },
    strokeWidth: 8,
    mainPath: 'M 581 480 C 646 486, 718 468, 786 454',
    twigs: [
      { d: 'M 662 478 C 688 456, 716 442, 744 434', width: 3.4 },
      { d: 'M 718 466 C 742 480, 764 484, 780 482', width: 2.8 }
    ],
    leaves: [
      { x: 742, y: 435, rotate: -32, scale: 0.95, color: '#7CB37A' },
      { x: 708, y: 448, rotate: -48, scale: 0.85, color: '#9ED096' },
      { x: 768, y: 456, rotate: -14, scale: 1.0, color: '#9ED096' },
      { x: 774, y: 480, rotate: 24, scale: 0.85, color: '#B8DFB0' },
      { x: 738, y: 476, rotate: 38, scale: 0.82, color: '#5F9962' },
      { x: 752, y: 438, rotate: 0, scale: 0.9, blossom: true }
    ],
    cardStyle: { left: '68.6%', top: '68.5%' },
    scrollWindow: [0.18, 0.33]
  },
  adolescence: {
    origin: { x: 582, y: 410 },
    tip: { x: 368, y: 382 },
    strokeWidth: 7.5,
    mainPath: 'M 582 410 C 516 416, 442 394, 368 382',
    twigs: [
      { d: 'M 502 406 C 474 382, 446 368, 416 360', width: 3.2 },
      { d: 'M 438 394 C 414 408, 394 414, 376 412', width: 2.6 }
    ],
    leaves: [
      { x: 420, y: 360, rotate: -142, scale: 0.96, color: '#8FC88B' },
      { x: 454, y: 372, rotate: -122, scale: 0.86, color: '#5F9962' },
      { x: 388, y: 384, rotate: -165, scale: 1.0, color: '#9ED096' },
      { x: 378, y: 410, rotate: 152, scale: 0.86, color: '#B8DFB0' },
      { x: 414, y: 404, rotate: 138, scale: 0.84, color: '#7CB37A' },
      { x: 404, y: 365, rotate: 0, scale: 0.95, blossom: true },
      { x: 446, y: 400, rotate: 0, scale: 0.78, blossom: true }
    ],
    cardStyle: { right: '69%', top: '57%' },
    scrollWindow: [0.30, 0.45]
  },
  'higher-education': {
    origin: { x: 575, y: 338 },
    tip: { x: 792, y: 310 },
    strokeWidth: 7,
    mainPath: 'M 575 338 C 644 344, 720 322, 792 310',
    twigs: [
      { d: 'M 658 336 C 686 312, 718 298, 748 290', width: 3.1 },
      { d: 'M 722 322 C 746 336, 768 340, 784 338', width: 2.6 }
    ],
    leaves: [
      { x: 746, y: 290, rotate: -28, scale: 0.98, color: '#7CB37A' },
      { x: 712, y: 304, rotate: -45, scale: 0.88, color: '#9ED096' },
      { x: 774, y: 312, rotate: -12, scale: 1.02, color: '#8FC88B' },
      { x: 780, y: 336, rotate: 22, scale: 0.88, color: '#B8DFB0' },
      { x: 742, y: 332, rotate: 38, scale: 0.84, color: '#5F9962' },
      { x: 758, y: 294, rotate: 0, scale: 1.0, blossom: true },
      { x: 702, y: 332, rotate: 0, scale: 0.8, blossom: true }
    ],
    cardStyle: { left: '69%', top: '46%' },
    scrollWindow: [0.42, 0.57]
  },
  'career-independence': {
    origin: { x: 576, y: 266 },
    tip: { x: 372, y: 238 },
    strokeWidth: 6.5,
    mainPath: 'M 576 266 C 510 272, 438 248, 372 238',
    twigs: [
      { d: 'M 498 262 C 470 238, 444 224, 414 218', width: 3.0 },
      { d: 'M 438 250 C 414 264, 396 270, 378 268', width: 2.5 }
    ],
    leaves: [
      { x: 418, y: 218, rotate: -145, scale: 0.96, color: '#5F9962' },
      { x: 452, y: 230, rotate: -124, scale: 0.86, color: '#7CB37A' },
      { x: 392, y: 240, rotate: -165, scale: 1.0, color: '#9ED096' },
      { x: 382, y: 266, rotate: 150, scale: 0.88, color: '#8FC88B' },
      { x: 416, y: 260, rotate: 138, scale: 0.84, color: '#B8DFB0' },
      { x: 406, y: 222, rotate: 0, scale: 0.94, blossom: true }
    ],
    cardStyle: { right: '68.8%', top: '35%' },
    scrollWindow: [0.54, 0.69]
  },
  'family-health-leadership': {
    origin: { x: 580, y: 196 },
    tip: { x: 786, y: 168 },
    strokeWidth: 6,
    mainPath: 'M 580 196 C 646 202, 718 178, 786 168',
    twigs: [
      { d: 'M 660 192 C 686 170, 716 156, 744 148', width: 2.8 },
      { d: 'M 718 180 C 742 194, 764 198, 778 196', width: 2.4 }
    ],
    leaves: [
      { x: 742, y: 148, rotate: -30, scale: 0.94, color: '#6EA871' },
      { x: 708, y: 162, rotate: -48, scale: 0.86, color: '#9ED096' },
      { x: 768, y: 170, rotate: -14, scale: 0.98, color: '#7CB37A' },
      { x: 774, y: 194, rotate: 24, scale: 0.86, color: '#B8DFB0' },
      { x: 738, y: 188, rotate: 38, scale: 0.82, color: '#5F9962' },
      { x: 752, y: 152, rotate: 0, scale: 0.92, blossom: true }
    ],
    cardStyle: { left: '68.6%', top: '24%' },
    scrollWindow: [0.66, 0.81]
  },
  'senior-years': {
    origin: { x: 578, y: 128 },
    tip: { x: 388, y: 102 },
    strokeWidth: 5.5,
    mainPath: 'M 578 128 C 518 134, 452 112, 388 102',
    twigs: [
      { d: 'M 504 124 C 478 102, 452 88, 424 82', width: 2.6 },
      { d: 'M 448 112 C 424 126, 408 132, 392 130', width: 2.2 }
    ],
    leaves: [
      { x: 428, y: 82, rotate: -145, scale: 0.94, color: '#9ED096' },
      { x: 460, y: 94, rotate: -124, scale: 0.85, color: '#7CB37A' },
      { x: 406, y: 104, rotate: -165, scale: 0.98, color: '#B8DFB0' },
      { x: 396, y: 128, rotate: 152, scale: 0.84, color: '#8FC88B' },
      { x: 428, y: 122, rotate: 138, scale: 0.8, color: '#7CB37A' },
      { x: 416, y: 86, rotate: 0, scale: 0.95, blossom: true }
    ],
    cardStyle: { right: '67.4%', top: '13%' },
    scrollWindow: [0.76, 0.91]
  }
};

function BranchLabelCard({ phase, geometry, scrollYProgress, isActive, shouldReduceMotion, onHover, onLeave }) {
  const [start, end] = geometry.scrollWindow;
  const labelStart = Math.min(start + 0.06, end);
  const labelEnd = Math.min(end + 0.04, 0.98);
  const opacity = useTransform(scrollYProgress, [labelStart, labelEnd], [0, 1]);
  const xOffset = useTransform(
    scrollYProgress,
    [labelStart, labelEnd],
    [phase.side === 'left' ? -18 : 18, 0]
  );

  const isLeft = phase.side === 'left';

  return (
    <motion.div
      style={{
        ...geometry.cardStyle,
        opacity: shouldReduceMotion ? 1 : opacity,
        x: shouldReduceMotion ? 0 : xOffset
      }}
      className={`life-tree-label-card absolute -translate-y-1/2 w-[30%] max-w-[330px] ${
        isActive ? 'z-30' : 'z-20'
      }`}
    >
      <Link
        to={`/life-stage/${phase.id}`}
        onMouseEnter={() => onHover(phase.id)}
        onMouseLeave={onLeave}
        onFocus={() => onHover(phase.id)}
        onBlur={onLeave}
        className={`group block rounded-2xl border px-3.5 py-2.5 transition-[transform,border-color,background-color,box-shadow] duration-150 backdrop-blur-sm ${
          isLeft ? 'text-right' : 'text-left'
        } ${
          isActive
            ? 'bg-white/95 border-[#A45EAF] shadow-md ring-2 ring-[#E7C2ED]/70 -translate-y-0.5'
            : 'bg-white/85 border-[#E7C2ED]/60 shadow-sm hover:bg-white'
        }`}
      >
        <div className={`flex items-center gap-2 mb-1 ${isLeft ? 'justify-end' : 'justify-start'}`}>
          <span className="inline-flex items-center rounded-full bg-[#EDE7F6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#673AB7]">
            {phase.ageLabel}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2E5A36]/80">
            Stage {phase.order}
          </span>
        </div>

        <h3 className="text-sm lg:text-[15px] font-extrabold text-[#252328] leading-snug group-hover:text-[#673AB7] transition-colors">
          {phase.title}
        </h3>

        <p className="mt-1 text-[11.5px] leading-snug text-[#5E5A63] line-clamp-2">
          {phase.shortDesc}
        </p>

        <span
          className={`mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#A45EAF] transition-opacity ${
            isActive ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
          }`}
        >
          {isLeft ? (
            <>
              <ArrowRight size={12} className="rotate-180" />
              <span>Explore opportunities</span>
            </>
          ) : (
            <>
              <span>Explore opportunities</span>
              <ArrowRight size={12} />
            </>
          )}
        </span>
      </Link>
    </motion.div>
  );
}

export default function LifeTree() {
  const sectionRootRef = useRef(null);
  const desktopSectionRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (location.hash === '#life-stages' && sectionRootRef.current) {
      sectionRootRef.current.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }, [location.hash, shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: desktopSectionRef,
    offset: ['start start', 'end end']
  });

  // Trunk growth: starts as a small sprout at the base (0.04) and grows upward to 1.0
  const lowerTrunkProgress = useTransform(scrollYProgress, [0.0, 0.34], [0.07, 1]);
  const midTrunkProgress = useTransform(scrollYProgress, [0.28, 0.64], [0, 1]);
  const upperTrunkProgress = useTransform(scrollYProgress, [0.58, 0.90], [0, 1]);
  const heartwoodProgress = useTransform(scrollYProgress, [0.0, 0.88], [0.05, 1]);
  const rootsProgress = useTransform(scrollYProgress, [0.0, 0.22], [0.35, 1]);
  const crownOpacity = useTransform(scrollYProgress, [0.82, 0.96], [0, 1]);
  const crownScale = useTransform(scrollYProgress, [0.82, 0.96], [0.6, 1]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  const activePhase = agePhases.find((p) => p.id === hoveredId) || null;

  const handleSelectPhase = (phaseId) => {
    navigate(`/life-stage/${phaseId}`);
  };

  return (
    <section
      ref={sectionRootRef}
      id="life-stages"
      className="life-journey-section relative bg-[#FAF7F2] border-y border-[#EDE7F6]"
      aria-labelledby="her-journey-heading"
    >
      {/* Subtle organic background accents */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#E7C2ED]/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[680px] h-[260px] rounded-full bg-[#9ED096]/15 blur-3xl" />
      </div>

      {/* DESKTOP: Sticky Scroll-Driven Organic Tree */}
      <div ref={desktopSectionRef} className="hidden md:block relative h-[285vh]">
        <div className="sticky top-[68px] h-[calc(100vh-68px)] flex flex-col justify-between px-4 lg:px-8 py-4 lg:py-6 overflow-hidden">
          {/* Header */}
          <div className="relative z-10 text-center max-w-3xl mx-auto shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE7F6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#673AB7] mb-2">
              <Sparkles size={12} className="text-[#A45EAF]" />
              Woman&apos;s Age Journey
            </span>
            <h2
              id="her-journey-heading"
              className="life-journey-title text-3xl lg:text-[42px] font-bold text-[#252328] leading-tight"
            >
              Her Journey, Her Growth
            </h2>
            <p className="mt-1.5 text-sm lg:text-base text-[#5E5A63]">
              Every stage of life brings new opportunities.
            </p>
          </div>

          {/* Interactive SVG + Overlay Stage Canvas */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center my-2">
            <div className="relative h-full w-auto max-w-full aspect-[1160/660] max-h-[660px]">
              <svg
                viewBox="0 0 1160 660"
                className="w-full h-full overflow-visible select-none"
                role="img"
                aria-label="Interactive organic tree showing seven stages of a woman's life from early childhood to senior years"
              >
                <defs>
                  <filter id="udaan-leaf-glow" x="-35%" y="-35%" width="170%" height="170%">
                    <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#E59BD5" floodOpacity="0.85" />
                  </filter>
                  <radialGradient id="udaan-seed-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E59BD5" stopOpacity="0.55" />
                    <stop offset="65%" stopColor="#9ED096" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Soft earthy cream mound & roots */}
                <ellipse cx="580" cy="636" rx="135" ry="16" fill="#E8E1D5" opacity="0.7" />
                <circle cx="580" cy="624" r="36" fill="url(#udaan-seed-glow)" />

                <motion.path
                  d="M 580 626 C 562 634, 535 642, 502 646"
                  fill="none"
                  stroke="#2E5A36"
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : rootsProgress }}
                />
                <motion.path
                  d="M 580 626 C 598 634, 626 642, 658 646"
                  fill="none"
                  stroke="#2E5A36"
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : rootsProgress }}
                />
                <motion.path
                  d="M 580 628 C 578 638, 566 646, 550 650"
                  fill="none"
                  stroke="#3A6B42"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : rootsProgress }}
                />

                {/* Seed & Young Sprout at the base (always visible initially) */}
                <g transform="translate(580, 626)">
                  <path
                    d="M -11 4 C -11 -6, -3 -12, 0 -13 C 3 -12, 11 -6, 11 4 C 11 10, 6 13, 0 13 C -6 13, -11 10, -11 4 Z"
                    fill="#2E5A36"
                  />
                  <path
                    d="M -4 3 C -4 -2, -1 -6, 0 -7 C 1 -6, 4 -2, 4 3 C 4 7, 2 9, 0 9 C -2 9, -4 7, -4 3 Z"
                    fill="#9ED096"
                    opacity="0.7"
                  />
                  {/* Tiny basal sprout leaves */}
                  <path
                    d="M 0 -4 C -10 -14, -22 -14, -25 -6 C -18 0, -8 0, 0 -4 Z"
                    fill="#7CB37A"
                  />
                  <path
                    d="M 0 -5 C 10 -15, 22 -15, 25 -7 C 18 -1, 8 -1, 0 -5 Z"
                    fill="#9ED096"
                  />
                </g>

                {/* Tapered organic tree trunk growing upward with scroll */}
                <motion.path
                  d="M 580 626 C 572 560, 588 492, 581 428"
                  fill="none"
                  stroke="#264C2E"
                  strokeWidth={18}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : lowerTrunkProgress }}
                />
                <motion.path
                  d="M 581 436 C 577 372, 573 308, 578 240"
                  fill="none"
                  stroke="#2E5A36"
                  strokeWidth={13}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : midTrunkProgress }}
                />
                <motion.path
                  d="M 578 248 C 583 190, 576 132, 580 68"
                  fill="none"
                  stroke="#36663F"
                  strokeWidth={8.5}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : upperTrunkProgress }}
                />
                {/* Soft inner botanical bark highlight */}
                <motion.path
                  d="M 580 624 C 570 540, 592 455, 578 365 C 566 285, 590 205, 578 122 C 574 100, 582 82, 580 70"
                  fill="none"
                  stroke="#6EA871"
                  strokeOpacity={0.35}
                  strokeWidth={3}
                  strokeLinecap="round"
                  style={{ pathLength: shouldReduceMotion ? 1 : heartwoodProgress }}
                />

                {/* Top Canopy Crown Leaves & Blossoms */}
                <motion.g
                  style={{
                    opacity: shouldReduceMotion ? 1 : crownOpacity,
                    scale: shouldReduceMotion ? 1 : crownScale,
                    transformOrigin: '580px 68px'
                  }}
                >
                  <path d="M 580 68 C 572 48, 558 34, 540 26" fill="none" stroke="#36663F" strokeWidth={3.2} strokeLinecap="round" />
                  <path d="M 580 68 C 590 46, 606 34, 624 28" fill="none" stroke="#36663F" strokeWidth={3.2} strokeLinecap="round" />
                  <path d="M 580 68 C 580 46, 580 30, 580 16" fill="none" stroke="#36663F" strokeWidth={3} strokeLinecap="round" />

                  <g transform="translate(542, 27) rotate(-140)">
                    <path d="M 0 0 C 6 -8, 18 -8, 22 0 C 18 8, 6 8, 0 0 Z" fill="#9ED096" />
                  </g>
                  <g transform="translate(622, 29) rotate(-35)">
                    <path d="M 0 0 C 6 -8, 18 -8, 22 0 C 18 8, 6 8, 0 0 Z" fill="#7CB37A" />
                  </g>
                  <g transform="translate(580, 18) rotate(-90)">
                    <path d="M 0 0 C 6 -8, 18 -8, 22 0 C 18 8, 6 8, 0 0 Z" fill="#8FC88B" />
                  </g>
                  <circle cx="562" cy="40" r="6" fill="#E59BD5" opacity="0.9" />
                  <circle cx="562" cy="40" r="2.2" fill="#FFFDF9" />
                  <circle cx="602" cy="42" r="5.5" fill="#E7C2ED" opacity="0.95" />
                  <circle cx="602" cy="42" r="2" fill="#FFFDF9" />
                </motion.g>

                {/* Seven Independently Interactive Age Branches */}
                {agePhases.map((phase) => {
                  const geometry = BRANCH_GEOMETRIES[phase.id];
                  return (
                    <TreeBranch
                      key={phase.id}
                      phase={phase}
                      geometry={geometry}
                      scrollYProgress={scrollYProgress}
                      scrollWindow={geometry.scrollWindow}
                      isActive={hoveredId === phase.id}
                      shouldReduceMotion={shouldReduceMotion}
                      onHover={setHoveredId}
                      onLeave={() => setHoveredId(null)}
                      onSelect={handleSelectPhase}
                    />
                  );
                })}
              </svg>

              {/* Accessible HTML Label Cards Positioned Beside Each Branch */}
              {agePhases.map((phase) => (
                <BranchLabelCard
                  key={phase.id}
                  phase={phase}
                  geometry={BRANCH_GEOMETRIES[phase.id]}
                  scrollYProgress={scrollYProgress}
                  isActive={hoveredId === phase.id}
                  shouldReduceMotion={shouldReduceMotion}
                  onHover={setHoveredId}
                  onLeave={() => setHoveredId(null)}
                />
              ))}
            </div>
          </div>

          {/* Bottom Interactive Status / Scroll Cue */}
          <div className="relative z-10 flex items-center justify-center shrink-0 min-h-[36px]">
            {activePhase ? (
              <div className="inline-flex items-center gap-3 rounded-full bg-white/95 border border-[#E7C2ED] px-5 py-1.5 shadow-sm text-xs lg:text-sm">
                <span className="font-extrabold text-[#673AB7]">{activePhase.title}</span>
                <span className="text-[#A45EAF] font-bold">({activePhase.ageLabel})</span>
                <span className="hidden lg:inline text-[#5E5A63]">— {activePhase.shortDesc}</span>
                <span className="font-bold text-[#2E5A36]">Click branch to open →</span>
              </div>
            ) : (
              <motion.p
                style={{ opacity: shouldReduceMotion ? 1 : scrollHintOpacity }}
                className="text-xs lg:text-sm font-semibold text-[#5E5A63] bg-white/80 border border-[#EDE7F6] rounded-full px-4 py-1.5"
              >
                Scroll gently to grow her journey · Click any branch to explore schemes &amp; rights
              </motion.p>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE: Simplified Vertical Botanical Tree (No Horizontal Scroll, Large Tap Targets) */}
      <div className="md:hidden px-4 py-14 relative z-10">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE7F6] px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#673AB7] mb-2">
            <Sparkles size={12} className="text-[#A45EAF]" />
            Woman&apos;s Age Journey
          </span>
          <h2 className="life-journey-title text-3xl font-bold text-[#252328] leading-tight">
            Her Journey, Her Growth
          </h2>
          <p className="mt-2 text-sm text-[#5E5A63] max-w-md mx-auto">
            Every stage of life brings new opportunities. Tap any branch to explore dedicated schemes and resources.
          </p>
        </div>

        {/* Sprout Seed Header on Mobile */}
        <div className="flex items-center gap-3 mb-4 pl-2">
          <div className="w-10 h-10 rounded-full bg-[#EDE7F6] border border-[#E7C2ED] flex items-center justify-center shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20 C12 13, 12 9, 12 6" stroke="#2E5A36" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M12 10 C8 6, 4 6, 3 10 C6 13, 9 12, 12 10 Z" fill="#7CB37A" />
              <path d="M12 9 C16 5, 20 5, 21 9 C18 12, 15 11, 12 9 Z" fill="#9ED096" />
            </svg>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A36]">
            Roots to Crown · 7 Life Stages
          </span>
        </div>

        <div className="relative pl-10 space-y-4">
          {/* Continuous vertical forest-green trunk on mobile */}
          <div
            className="absolute left-[26px] top-0 bottom-4 w-1.5 rounded-full bg-gradient-to-b from-[#36663F] via-[#2E5A36] to-[#23472A]"
            aria-hidden="true"
          />

          {agePhases.map((phase, idx) => (
            <motion.div
              key={phase.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className="relative"
            >
              {/* Curved organic SVG branch connector from trunk to card */}
              <svg
                width="36"
                height="44"
                viewBox="0 0 36 44"
                className="absolute -left-[22px] top-5 overflow-visible pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M 4 28 C 12 28, 20 18, 34 18"
                  fill="none"
                  stroke="#2E5A36"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <g transform="translate(18, 16) rotate(-30)">
                  <path d="M 0 0 C 3 -4, 9 -4, 11 0 C 9 4, 3 4, 0 0 Z" fill="#9ED096" />
                </g>
                <circle cx="33" cy="18" r="4.5" fill={phase.accentColor} stroke="#2E5A36" strokeWidth="1.5" />
              </svg>

              <Link
                to={`/life-stage/${phase.id}`}
                className="block ml-2 rounded-2xl bg-white/95 border border-[#E7C2ED]/70 p-4 shadow-sm active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center rounded-full bg-[#EDE7F6] px-2.5 py-0.5 text-xs font-extrabold text-[#673AB7]">
                    {phase.ageLabel}
                  </span>
                  <span className="text-[11px] font-bold text-[#2E5A36]">
                    Stage {phase.order} · {phase.botanicalPhase}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#252328] mb-1">
                  {phase.title}
                </h3>
                <p className="text-xs text-[#5E5A63] leading-relaxed mb-2.5">
                  {phase.shortDesc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A45EAF]">
                  <span>Explore schemes &amp; benefits</span>
                  <ArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
