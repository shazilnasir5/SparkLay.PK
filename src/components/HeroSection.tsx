import React from 'react';
import { motion } from 'motion/react';
import { IMAGES, buildWhatsAppUrl } from '../data/sparklayData';

export const HeroSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum SparkLay.PK! I would like to book an at-home car detailing session in Islamabad / Rawalpindi.'
  );

  return (
    <section
      id="home"
      className="relative bg-gradient-to-r from-[#2E3C83] via-[#223073] to-[#16205C] text-white overflow-hidden pt-10 sm:pt-16 lg:pt-20 pb-28 sm:pb-40"
    >
      {/* Full-bleed background image combined seamlessly from the top of the hero section */}
      <img
        src={IMAGES.heroFoamCar}
        alt="Luxury sedan covered in snow foam with water splash arcing over the hood by SparkLay.PK"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[68%_bottom] sm:object-right md:object-[74%_center] mix-blend-lighten opacity-65 sm:opacity-80"
      />
      {/* Directional contrast & top-seam gradient matching the navbar stop-for-stop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(22,32,92,0) 58%, rgba(22,32,92,0.88) 100%), linear-gradient(90deg, rgba(46,60,131,0.96) 0%, rgba(34,48,115,0.84) 44%, rgba(22,32,92,0.28) 76%, rgba(22,32,92,0.72) 100%)',
        }}
      />
      {/* Top 100%-matched seamless transition strip from navbar into hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-28"
        style={{
          background:
            'linear-gradient(90deg, #2E3C83 0%, #223073 50%, #16205C 100%)',
          maskImage: 'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.45) 45%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.45) 45%, transparent 100%)',
        }}
      />

      {/* Subtle studio lighting aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[680px] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(108,201,244,0.38) 0%, rgba(22,32,92,0) 70%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center min-h-[390px] sm:min-h-[460px] lg:min-h-[500px]">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 relative z-20">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#6CC9F4] mb-4 sm:mb-5"
            >
              · ISLAMABAD &amp; RAWALPINDI&apos;S PREMIUM AT-HOME CAR CARE
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold uppercase tracking-tight text-[40px] sm:text-[58px] xl:text-[68px] leading-[0.94] text-white"
            >
              <span className="block">PROFESSIONAL</span>
              <span className="block">CAR DETAILING</span>
              <span className="block text-[#6CC9F4]">AT YOUR DOORSTEP</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 text-[15px] sm:text-[17px] leading-[1.65] text-[#D2DCF0] max-w-xl"
            >
              Foam wash, deep detailing, paint correction &amp; more — delivered at
              your home by expert hands with premium products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center justify-center px-7 py-4 rounded-lg bg-[#0D1442] border border-[#6CC9F4]/35 text-white text-xs font-bold uppercase tracking-[0.15em] shadow-[0_14px_34px_rgba(6,9,30,0.45)] hover:border-[#6CC9F4] hover:bg-[#090F36] transition-all whitespace-nowrap shrink-0"
              >
                BOOK ON WHATSAPP
              </a>
              <a
                href="#packages"
                className="inline-flex items-center justify-center px-7 py-4 rounded-lg border border-white/45 text-white text-xs font-bold uppercase tracking-[0.15em] hover:bg-white hover:text-[#16205C] transition-all whitespace-nowrap shrink-0"
              >
                VIEW PACKAGES
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom layered cyan wave + SCROLL cue */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <div className="flex flex-col items-center mb-1">
          <a
            href="#about"
            className="pointer-events-auto text-[10px] font-bold uppercase tracking-[0.26em] text-[#6CC9F4] hover:text-white transition-colors"
          >
            SCROLL
          </a>
          <span className="w-[1px] h-6 bg-[#6CC9F4]/80 mt-1.5" />
        </div>

        <svg
          viewBox="0 0 1440 90"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 md:h-20 block"
          aria-hidden="true"
        >
          <path
            d="M0 32C280 86 580 88 860 44C1080 10 1280 14 1440 42V90H0V32Z"
            fill="#6CC9F4"
            fillOpacity="0.28"
          />
          <path
            d="M0 48C320 92 640 76 960 36C1160 12 1320 26 1440 52V90H0V48Z"
            fill="#6CC9F4"
            fillOpacity="0.55"
          />
          <path
            d="M0 64C360 94 720 62 1080 42C1250 32 1365 44 1440 60V90H0V64Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
};
