import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

export const EASE_OUT = [0.23, 1, 0.32, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.52,
  style,
  ...rest
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function ClipReveal({
  children,
  className,
  delay = 0,
  duration = 0.72,
  direction = 'right',
  style,
  ...rest
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style} {...rest}>
        {children}
      </div>
    );
  }

  const hiddenClip =
    direction === 'up' ? 'inset(12% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)';

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ clipPath: hiddenClip, opacity: 0.92 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      <motion.div
        className="w-full h-full"
        initial={{ scale: 1.045 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: duration + 0.14, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function CountUp({ value, className, duration = 0.9, delay = 0 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  const raw = String(value);
  const match = raw.match(/^([\d,]+)(.*)$/);
  const target = match ? Number(match[1].replace(/,/g, '')) : NaN;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(raw);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reduced || Number.isNaN(target) || !inView || hasAnimated.current) {
      return undefined;
    }
    hasAnimated.current = true;
    setDisplay(`0${suffix}`);

    const controls = animate(0, target, {
      duration,
      delay,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest)}${suffix}`);
      },
      onComplete: () => {
        setDisplay(raw);
      },
    });

    return () => controls.stop();
  }, [delay, duration, inView, raw, reduced, suffix, target]);

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: 'inline-grid',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <span aria-hidden="true" style={{ gridArea: '1 / 1', visibility: 'hidden' }}>
        {raw}
      </span>
      <span style={{ gridArea: '1 / 1' }}>{reduced ? raw : display}</span>
    </span>
  );
}
