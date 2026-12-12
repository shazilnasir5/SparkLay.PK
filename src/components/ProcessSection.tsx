import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES, PROCESS_STEPS, buildWhatsAppUrl } from '../data/sparklayData';

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || window.innerWidth < 1024) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;
      const nextIndex = Math.min(
        PROCESS_STEPS.length - 1,
        Math.floor(progress * PROCESS_STEPS.length)
      );
      setActiveIndex(nextIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum SparkLay.PK! I want to schedule a mobile car detailing appointment.'
  );

  const handlePrevStep = () => {
    setActiveIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  };

  const handleNextStep = () => {
    setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-[#06091E] text-white lg:min-h-[260vh]"
    >
      {/* Pinned sticky stage on desktop, swipeable/interactive full-bleed stage on mobile */}
      <div
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 40) {
            if (diff > 0) handleNextStep();
            else handlePrevStep();
          }
          touchStartX.current = null;
        }}
        className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] min-h-[580px] flex flex-col justify-between overflow-hidden relative py-16 sm:py-20 lg:py-14"
      >
        {/* Moody detailing photo backdrop with dark navy overlay */}
        <img
          src={IMAGES.processBackdrop}
          alt="Machine polishing under dark detailing studio lighting"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(120deg, rgba(6,9,30,0.95) 0%, rgba(14,23,69,0.84) 55%, rgba(6,9,30,0.94) 100%)',
          }}
        />

        <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 relative z-10 flex flex-col justify-between h-full gap-8 lg:gap-10">
          {/* Top Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6CC9F4] mb-2.5">
                · OUR SIMPLE PROCESS
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[56px] leading-[0.94] text-white">
                FROM WHATSAPP TO{' '}
                <span className="text-[#6CC9F4]">SHOWROOM SHINE</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/70 max-w-xl">
                Four effortless stages from quick slot reservation to final
                driveway inspection across Islamabad &amp; Rawalpindi.
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
              <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-wider tabular-nums text-white">
                <span className="text-[#6CC9F4]">{currentStep.num}</span>{' '}
                <span className="text-white/30">/ 04</span>
              </div>

              {/* Mobile quick step switcher */}
              <div className="flex lg:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  aria-label="Previous process step"
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:text-[#6CC9F4] cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  aria-label="Next process step"
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:text-[#6CC9F4] cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Center Crossfading Step Content */}
          <div className="my-auto py-2 sm:py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.num}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8"
              >
                {/* Huge ghost number left */}
                <div className="lg:col-span-4 flex items-center">
                  <span
                    aria-hidden="true"
                    className="font-display font-extrabold text-[88px] sm:text-[150px] xl:text-[220px] leading-[0.8] text-white/[0.08] select-none tabular-nums"
                  >
                    {currentStep.num}
                  </span>
                </div>

                {/* Step details right */}
                <div className="lg:col-span-8">
                  <span className="inline-block text-[12px] font-bold uppercase tracking-[0.22em] text-[#6CC9F4] mb-2">
                    {currentStep.label}
                  </span>
                  <h3 className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-5xl xl:text-6xl leading-[0.95] text-white">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2 font-serif-italic text-base sm:text-xl text-[#6CC9F4]">
                    {currentStep.tagline}
                  </p>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D0DBEE] max-w-2xl">
                    {currentStep.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
                    {currentStep.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#6CC9F4] mt-1.5 shrink-0 shadow-[0_0_8px_#6CC9F4]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Progress Bar + 4 Step Dots + CTA */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 pt-4 border-t border-white/10">
            <div className="w-full md:max-w-md">
              <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-[#6CC9F4] transition-all duration-300"
                  style={{
                    width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`,
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {PROCESS_STEPS.map((step, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${step.label}: ${step.title}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? 'w-10 bg-[#6CC9F4] shadow-[0_0_12px_rgba(108,201,244,0.65)]'
                          : 'w-2.5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
                <span className="ml-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65">
                  {currentStep.title}
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#6CC9F4] text-[#0E1745] text-xs font-extrabold uppercase tracking-[0.15em] shadow-[0_12px_28px_rgba(108,201,244,0.3)] hover:bg-[#8BD7F8] transition-colors whitespace-nowrap shrink-0"
            >
              BOOK NOW ON WHATSAPP
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
