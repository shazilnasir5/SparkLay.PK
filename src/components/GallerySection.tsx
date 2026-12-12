import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY_SLIDES } from '../data/sparklayData';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showBeforeNote, setShowBeforeNote] = useState(false);
  const [cardStep, setCardStep] = useState(220);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateStep = () => {
      if (window.innerWidth < 640) setCardStep(120);
      else if (window.innerWidth < 1024) setCardStep(180);
      else setCardStep(220);
    };
    updateStep();
    window.addEventListener('resize', updateStep);
    return () => window.removeEventListener('resize', updateStep);
  }, []);

  const total = GALLERY_SLIDES.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#06091E] text-white py-20 lg:py-32 overflow-hidden"
    >
      {/* Ambient radial glow behind active card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(108,201,244,0.45) 0%, rgba(6,9,30,0) 70%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6CC9F4] mb-3">
              · TRANSFORMATION GALLERY
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[56px] leading-[0.94] text-white">
              BEFORE &amp; AFTER <span className="text-[#6CC9F4]">RESULTS</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowBeforeNote((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                showBeforeNote
                  ? 'bg-[#6CC9F4] border-[#6CC9F4] text-[#0E1745]'
                  : 'border-white/25 text-white/80 hover:border-[#6CC9F4] hover:text-[#6CC9F4]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showBeforeNote ? 'Viewing Before Notes' : 'Compare Before / After'}</span>
            </button>
          </div>
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className="relative h-[410px] sm:h-[540px] flex items-center justify-center select-none"
          style={{ perspective: '1200px' }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
          aria-label="Before and after detailing gallery carousel"
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous gallery result"
            className="absolute left-0 sm:left-4 lg:left-10 z-30 w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-white/25 bg-[#0E1745]/85 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#6CC9F4] hover:border-[#6CC9F4] hover:text-[#0E1745] hover:shadow-[0_0_26px_rgba(108,201,244,0.65)] transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Cards */}
          <div className="relative w-full h-full flex items-center justify-center">
            {GALLERY_SLIDES.map((slide, idx) => {
              const offset = getOffset(idx);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;

              if (!isVisible) return null;

              const isCenter = offset === 0;
              const translateX = offset * cardStep;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64;
              const rotateY = offset * -24;
              const zIndex = 20 - absOffset * 5;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.55 : 0.22;

              return (
                <div
                  key={slide.id}
                  onClick={() => !isCenter && setActiveIndex(idx)}
                  style={{
                    transform: `translate3d(${translateX}px, 0, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                    zIndex,
                    opacity,
                  }}
                  className={`absolute w-[248px] sm:w-[340px] h-[380px] sm:h-[500px] rounded-3xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isCenter
                      ? 'border-[#6CC9F4]/55 shadow-[0_30px_80px_rgba(0,0,0,0.65)] cursor-default'
                      : 'border-white/15 cursor-pointer brightness-75 hover:brightness-95'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={`${slide.vehicle} — ${slide.service}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#06091E] via-[#06091E]/35 to-transparent"
                  />

                  {/* Top tags */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#06091E]/80 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#6CC9F4] truncate">
                      {slide.highlightMetric}
                    </span>
                    <span className="font-display font-bold text-lg text-white/80 tabular-nums shrink-0">
                      {slide.num}
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#6CC9F4] mb-1">
                      {slide.service}
                    </div>
                    <h3 className="font-display font-extrabold uppercase tracking-tight text-2xl sm:text-3xl text-white leading-none">
                      {slide.vehicle}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-white/65">
                      {slide.location}
                    </p>

                    {isCenter && (
                      <div className="mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/15 text-[11px] sm:text-xs leading-relaxed">
                        <span className="font-bold uppercase tracking-[0.12em] text-[#6CC9F4] mr-1.5">
                          {showBeforeNote ? 'BEFORE:' : 'AFTER:'}
                        </span>
                        <span className="text-white/90">
                          {showBeforeNote ? slide.beforeSummary : slide.afterSummary}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next gallery result"
            className="absolute right-0 sm:right-4 lg:right-10 z-30 w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-white/25 bg-[#0E1745]/85 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#6CC9F4] hover:border-[#6CC9F4] hover:text-[#0E1745] hover:shadow-[0_0_26px_rgba(108,201,244,0.65)] transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Counter & Caption */}
        <div className="mt-8 flex flex-col items-center gap-2 text-center">
          <div className="font-display font-extrabold text-2xl tracking-[0.2em] tabular-nums text-white">
            <span className="text-[#6CC9F4]">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>{' '}
            <span className="text-white/35">—</span>{' '}
            <span>{String(total).padStart(2, '0')}</span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
            SWIPE OR USE ARROWS
          </p>
        </div>
      </div>
    </section>
  );
};
