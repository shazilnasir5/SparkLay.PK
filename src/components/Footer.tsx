import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MarqueeStrip } from './MarqueeStrip';
import {
  MARQUEE_FOOTER,
  WHATSAPP_DISPLAY_SPACED,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  buildWhatsAppUrl,
} from '../data/sparklayData';

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum SparkLay.PK! I would like to book a detail today.'
  );

  return (
    <footer className="bg-navy-vertical text-white overflow-hidden">
      {/* Top muted marquee strip */}
      <MarqueeStrip items={MARQUEE_FOOTER} variant="dark" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Giant condensed white text + large circular cyan-outlined arrow button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group py-12 sm:py-20 flex items-center justify-between gap-4 sm:gap-6 border-b border-white/15"
        >
          <span className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-6xl lg:text-[78px] leading-[0.9] text-white group-hover:text-[#6CC9F4] transition-colors">
            BOOK A DETAIL TODAY
          </span>

          <span className="w-14 h-14 sm:w-24 sm:h-24 rounded-full border-2 border-[#6CC9F4] text-[#6CC9F4] group-hover:bg-[#6CC9F4] group-hover:text-[#0E1745] group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_28px_rgba(108,201,244,0.22)]">
            <ArrowUpRight className="w-6 h-6 sm:w-10 sm:h-10" />
          </span>
        </a>

        {/* Middle Contact & Logo Row */}
        <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 items-center gap-8 border-b border-white/15">
          {/* Left: Logo */}
          <div className="flex justify-start">
            <BrandLogo size="md" />
          </div>

          {/* Center: Phone, Service Area & Instagram link */}
          <div className="flex flex-col items-start md:items-center text-left md:text-center gap-1.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-2xl sm:text-3xl tracking-wide text-white hover:text-[#6CC9F4] transition-colors tabular-nums"
            >
              {WHATSAPP_DISPLAY_SPACED}
            </a>
            <p className="text-sm text-white/65">
              At-Home Service · Islamabad &amp; Rawalpindi
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#6CC9F4] hover:underline mt-0.5"
            >
              <span>↗ Instagram</span>
            </a>
          </div>

          {/* Right: 3 Outlined Social Circles */}
          <div className="flex items-center justify-start md:justify-end gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SparkLay.PK Instagram"
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SparkLay.PK WhatsApp"
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                <path
                  d="M20 11.5C20 16.1944 16.1944 20 11.5 20C9.991 20 8.574 19.607 7.345 18.918L4 20L5.134 16.776C4.414 15.512 4 14.053 4 12.5C4 7.80558 7.80558 4 12.5 4C17.1944 4 20 6.80558 20 11.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.5 9.2C9.5 9.2 10 12.2 13 14.2C13.6 14.6 14.3 14.8 14.8 14.3L15.4 13.7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SparkLay.PK Facebook"
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                <path
                  d="M14 8H16.5V4.5H13.5C10.9 4.5 9.5 6.1 9.5 8.7V11H7V14.5H9.5V20.5H13V14.5H16L16.5 11H13V9C13 8.4 13.4 8 14 8Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <span>© 2026 SparkLay.PK. All rights reserved.</span>
          <span>Mobile At-Home Car Detailing · Islamabad &amp; Rawalpindi</span>
        </div>
      </div>
    </footer>
  );
};
