import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const ABOUT_CHECKS = [
  'At-Home Service',
  'Interior & Exterior',
  'Engine Bay',
  'Paint Correction',
  'Compound Polish',
  'Wheel & Tyre Care',
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-white py-20 lg:py-32 overflow-hidden"
    >
      {/* Subtle large edge watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-extrabold text-[150px] sm:text-[220px] leading-none text-[#16205C]/[0.03] absolute -right-4 sm:-right-8 top-8 sm:top-12"
      >
        SL
      </span>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Framed image + floating badges */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative pb-8 pr-3 sm:pr-8"
          >
            {/* Offset royal blue frame behind photo */}
            <div
              aria-hidden="true"
              className="absolute top-4 left-4 sm:top-6 sm:left-6 right-0 bottom-0 rounded-2xl bg-[#2E3C83]"
            />

            <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(22,32,92,0.18)] bg-[#16205C]">
              <img
                src="/assets/aistudio/1__2__7b415d6a.webp"
                alt="SparkLay.PK detailing specialist machine-polishing a black luxury car hood"
                referrerPolicy="no-referrer"
                className="w-full h-[300px] sm:h-[460px] object-cover object-center"
              />

              {/* Top-right navy pill badge */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#16205C]/95 backdrop-blur-sm border border-[#6CC9F4]/35 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white shadow-lg">
                TRUSTED AUTO DETAILING
              </div>
            </div>

            {/* Bottom-right overlapping cyan stats box */}
            <div className="absolute -bottom-2 right-1 sm:right-2 bg-[#6CC9F4] text-[#0E1745] rounded-2xl px-5 py-4 sm:px-7 sm:py-5 shadow-[0_20px_45px_rgba(108,201,244,0.38)]">
              <div className="font-display font-extrabold text-3xl sm:text-5xl leading-none tabular-nums">
                267+
              </div>
              <div className="mt-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#0E1745]/85">
                PROJECTS COMPLETED
              </div>
            </div>
          </motion.div>

          {/* Right Column: Copy, Checklist & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#35AFE8] mb-3">
              · WHO WE ARE
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[54px] leading-[0.95] text-[#16205C] text-balance">
              ISLAMABAD &amp; RAWALPINDI&apos;S MOST TRUSTED{' '}
              <span className="text-[#45BBE9]">AT-HOME DETAILING SERVICE</span>
            </h2>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#5C6B82]">
              SparkLay.PK was built to replace risky roadside wash stations with
              calm, studio-grade vehicle care right inside your own driveway. Our
              mobile units arrive fully equipped with onboard water, pressure
              systems, inspection lighting, and authentic{' '}
              <strong className="font-semibold text-[#16205C]">
                Koch-Chemie Germany
              </strong>{' '}
              formulas engineered to protect delicate clear coats and cabin trims.
            </p>

            <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#5C6B82]">
              From daily sedans to flagship luxury vehicles like the{' '}
              <strong className="font-semibold text-[#16205C]">BMW i7</strong>,{' '}
              <strong className="font-semibold text-[#16205C]">
                Hyundai Sonata N Line
              </strong>
              , and <strong className="font-semibold text-[#16205C]">MG HS</strong>,
              every appointment is performed by trained specialists who treat your
              car with showroom-level precision.
            </p>

            {/* Two-column checklist with cyan-ringed ticks */}
            <div className="mt-8 grid grid-cols-2 gap-y-3.5 gap-x-4 sm:gap-x-6">
              {ABOUT_CHECKS.map((item) => (
                <div key={item} className="flex items-center gap-2.5 sm:gap-3">
                  <span className="w-6 h-6 rounded-full border-2 border-[#6CC9F4] bg-[#6CC9F4]/10 text-[#16205C] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#16205C]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="btn-shine inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-lg bg-[#16205C] text-white text-xs font-bold uppercase tracking-[0.15em] shadow-[0_14px_30px_rgba(22,32,92,0.22)] hover:bg-[#2E3C83] transition-colors whitespace-nowrap"
              >
                BOOK A SERVICE
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
