import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface PreloaderProps {
  onComplete: () => void;
}

const HEADLINES = [
  {
    title: 'YOUR CAR IS VERY DIRTY',
    sub: 'We can see it from here, honestly',
  },
  {
    title: 'CHARGING THE FOAM CANNONS',
    sub: 'This is about to get extremely sudsy',
  },
  {
    title: 'MIXING KOCH-CHEMIE MAGIC',
    sub: 'German precision, right in your driveway',
  },
];

const CHECKLIST_ITEMS = [
  'Inspecting the situation',
  'Checking the appointment book',
  'Loading the SparkLay arsenal',
  'Calibrating foam sensors',
  'Buffing to a blinding shine',
  'Final quality check',
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(100);
      const quickExitTimer = setTimeout(() => {
        setExiting(true);
      }, 250);
      const quickDoneTimer = setTimeout(finishOnce, 500);
      return () => {
        clearTimeout(quickExitTimer);
        clearTimeout(quickDoneTimer);
      };
    }

    const totalMs = 2300;
    let start: number | null = null;
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let completeTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      if (completedRef.current) return;
      if (start === null) {
        start = now;
      }
      const elapsed = Math.max(0, now - start);
      const ratio = Math.min(Math.max(elapsed / totalMs, 0), 1);
      // Smooth ease-out curve for lively progress feel
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const next = Math.min(100, Math.max(0, Math.round(eased * 100)));
      setProgress(next);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => {
          setExiting(true);
          completeTimer = setTimeout(finishOnce, 600);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
      if (completeTimer) clearTimeout(completeTimer);
    };
  }, [finishOnce]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(finishOnce, 350);
  };

  const clampedProgress = Math.min(100, Math.max(0, progress));
  const headlineIndex = Math.max(
    0,
    Math.min(
      HEADLINES.length - 1,
      Math.floor((clampedProgress / 100) * HEADLINES.length)
    )
  );
  const currentStepIndex = Math.max(
    0,
    Math.min(
      CHECKLIST_ITEMS.length - 1,
      Math.floor((clampedProgress / 100) * CHECKLIST_ITEMS.length)
    )
  );
  const activeHeadline = HEADLINES[headlineIndex] ?? HEADLINES[0];

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: exiting ? '-100%' : '0%' }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#06091E] text-white flex flex-col justify-between px-6 py-8 sm:py-12 overflow-hidden"
      aria-label="Loading SparkLay.PK"
    >
      {/* Subtle radial ambient wash behind preloader */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(46, 60, 131, 0.45) 0%, rgba(6, 9, 30, 0) 65%)',
        }}
      />

      {/* Top centered SparkLay logo */}
      <div className="relative z-10 flex items-center justify-center pt-2">
        <BrandLogo size="lg" />
      </div>

      {/* Center rotating playful headlines + progress bar + checklist */}
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center my-auto py-6">
        <div className="min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={headlineIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
                {activeHeadline.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#6CC9F4] tracking-wide">
                {activeHeadline.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thin cyan progress bar with bold percentage */}
        <div className="w-full max-w-md mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
              ISLAMABAD &amp; RAWALPINDI MOBILE UNIT
            </span>
            <span className="font-display font-bold text-xl tabular-nums text-[#6CC9F4]">
              {progress}%
            </span>
          </div>
          <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#6CC9F4] rounded-full transition-[width] duration-75 shadow-[0_0_12px_rgba(108,201,244,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 6-item checklist */}
        <ul className="w-full max-w-sm grid grid-cols-1 gap-2 text-left">
          {CHECKLIST_ITEMS.map((item, idx) => {
            const isFinished = idx < currentStepIndex || progress === 100;
            const isCurrent = idx === currentStepIndex && progress < 100;
            return (
              <li
                key={item}
                className={`flex items-center gap-3 text-sm transition-colors duration-200 ${
                  isCurrent
                    ? 'text-white font-semibold'
                    : isFinished
                    ? 'text-white/35'
                    : 'text-white/25'
                }`}
              >
                <span className="w-4 h-4 flex items-center justify-center shrink-0">
                  {isCurrent ? (
                    <span className="w-2 h-2 rounded-full bg-[#6CC9F4] shadow-[0_0_8px_#6CC9F4]" />
                  ) : isFinished ? (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="w-3.5 h-3.5 text-[#6CC9F4]/60"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  )}
                </span>
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom skip button */}
      <div className="relative z-10 flex justify-center">
        <button
          type="button"
          onClick={handleSkip}
          className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 hover:text-[#6CC9F4] transition-colors cursor-pointer py-2 px-4"
        >
          Skip Intro →
        </button>
      </div>
    </motion.div>
  );
};
