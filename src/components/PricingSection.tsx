import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import {
  VEHICLE_CATEGORIES,
  PRICING_PACKAGES,
  VehicleSizeKey,
  buildWhatsAppUrl,
} from '../data/sparklayData';

const VehicleSilhouette: React.FC<{ size: VehicleSizeKey; active: boolean }> = ({
  size,
  active,
}) => {
  const stroke = active ? '#16205C' : '#5C6B82';
  if (size === 'hatchback') {
    return (
      <svg viewBox="0 0 36 18" fill="none" className="w-7 h-3.5 shrink-0" aria-hidden="true">
        <path
          d="M4 13H2.5C2 13 1.5 12.5 1.5 11.8V9.5C1.5 8.6 2.2 8 3 7.8L6.5 7L10.5 3.5H20.5L26 7.2L31.5 8.2C32.8 8.4 33.5 9.3 33.5 10.6V12C33.5 12.6 33 13 32.3 13H30.5M9.5 13H24.5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="7" cy="13.5" r="2.2" stroke={stroke} strokeWidth="1.6" />
        <circle cx="27.5" cy="13.5" r="2.2" stroke={stroke} strokeWidth="1.6" />
      </svg>
    );
  }
  if (size === 'sedan') {
    return (
      <svg viewBox="0 0 40 18" fill="none" className="w-8 h-3.5 shrink-0" aria-hidden="true">
        <path
          d="M4 13H2.2C1.7 13 1.4 12.5 1.4 11.8V9.8C1.4 9 2 8.3 2.9 8L7.5 7L12.5 3.3H23.5L29 7.2L36 8.3C37.2 8.5 38 9.4 38 10.7V12C38 12.6 37.5 13 36.8 13H33.5M10.5 13H27.5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="7.8" cy="13.5" r="2.2" stroke={stroke} strokeWidth="1.6" />
        <circle cx="30.5" cy="13.5" r="2.2" stroke={stroke} strokeWidth="1.6" />
      </svg>
    );
  }
  if (size === 'crossover') {
    return (
      <svg viewBox="0 0 40 20" fill="none" className="w-8 h-4 shrink-0" aria-hidden="true">
        <path
          d="M4.5 14H2.5C1.9 14 1.5 13.5 1.5 12.8V10C1.5 9 2.2 8.3 3.2 8L6.5 7.2L11 3.2H24.5L30.5 7.5L36.2 8.6C37.3 8.8 38 9.7 38 10.8V12.8C38 13.5 37.5 14 36.8 14H33.5M11 14H27.5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="8" cy="14.5" r="2.4" stroke={stroke} strokeWidth="1.6" />
        <circle cx="30.5" cy="14.5" r="2.4" stroke={stroke} strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 42 20" fill="none" className="w-8 h-4 shrink-0" aria-hidden="true">
      <path
        d="M5 14.5H2.5C1.9 14.5 1.5 14 1.5 13.2V9.5C1.5 8.5 2.2 7.8 3.2 7.5L5 7L8 2.8H29L33 7.5L38 8.5C39.2 8.8 40 9.6 40 10.8V13.2C40 14 39.4 14.5 38.6 14.5H35M11.5 14.5H29"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="15" r="2.5" stroke={stroke} strokeWidth="1.6" />
      <circle cx="32" cy="15" r="2.5" stroke={stroke} strokeWidth="1.6" />
    </svg>
  );
};

export const PricingSection: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<VehicleSizeKey>('sedan');
  const activeCategory =
    VEHICLE_CATEGORIES.find((v) => v.key === selectedSize) ?? VEHICLE_CATEGORIES[1];

  return (
    <section
      id="packages"
      className="relative bg-[#F7FBFE] py-20 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#35AFE8] mb-3">
              · TRANSPARENT PRICING
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[56px] leading-[0.94] text-[#16205C]">
              CHOOSE YOUR <span className="text-[#45BBE9]">PACKAGE</span>
            </h2>
          </div>

          <p className="text-sm font-medium text-[#5C6B82] lg:text-right max-w-xs">
            Final price confirmed on inspection. All prices in PKR.
          </p>
        </div>

        {/* Vehicle Size Pill Tab Bar */}
        <div className="flex flex-col items-center mb-12 sm:mb-14">
          <div
            role="tablist"
            aria-label="Vehicle size selector"
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#E6F1FA] border border-[#D4E6F5]"
          >
            {VEHICLE_CATEGORIES.map((cat) => {
              const isSelected = cat.key === selectedSize;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedSize(cat.key)}
                  className={`inline-flex items-center justify-center gap-2 sm:gap-2.5 px-3 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-white text-[#16205C] shadow-[0_8px_22px_rgba(22,32,92,0.12)]'
                      : 'text-[#5C6B82] hover:text-[#16205C]'
                  }`}
                >
                  <VehicleSilhouette size={cat.key} active={isSelected} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs font-medium text-[#5C6B82] text-center max-w-lg px-2">
            <span className="font-semibold text-[#16205C]">
              {activeCategory.label}:
            </span>{' '}
            {activeCategory.examples} · {activeCategory.durationBonus}
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-7 items-stretch pt-4">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const whatsappMsg = `Assalam-o-Alaikum SparkLay.PK! I would like to get the price and book the "${pkg.name}" package for my ${activeCategory.label}.`;
            const isHighlighted = pkg.highlighted;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative rounded-3xl p-6 sm:p-9 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-navy-vertical text-white shadow-[0_30px_70px_rgba(22,32,92,0.34)] border border-[#6CC9F4]/35 lg:-my-3'
                    : 'bg-white/95 backdrop-blur-sm text-[#16205C] border border-[#DCE8F4] shadow-[0_14px_40px_rgba(22,32,92,0.06)]'
                }`}
              >
                {/* Glass sheen overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
                >
                  <div
                    className={`absolute -top-24 -right-24 w-56 h-56 rounded-full blur-2xl ${
                      isHighlighted ? 'bg-[#6CC9F4]/15' : 'bg-[#6CC9F4]/10'
                    }`}
                  />
                </div>

                {/* Protruding MOST POPULAR pill */}
                {pkg.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-[#6CC9F4] text-[#0E1745] text-[11px] font-extrabold uppercase tracking-[0.16em] shadow-[0_8px_22px_rgba(108,201,244,0.45)] whitespace-nowrap">
                    {pkg.badge}
                  </div>
                )}

                <div className="relative z-10">
                  <p
                    className={`text-[11px] font-bold uppercase tracking-[0.18em] mb-2 ${
                      isHighlighted ? 'text-[#6CC9F4]' : 'text-[#35AFE8]'
                    }`}
                  >
                    · {pkg.eyebrow}
                  </p>
                  <h3 className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-[34px] leading-none">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-xs font-semibold uppercase tracking-[0.12em] ${
                      isHighlighted ? 'text-white/75' : 'text-[#5C6B82]'
                    }`}
                  >
                    {pkg.durations[selectedSize]}
                  </p>

                  {/* Price Area — strictly "Get Price on WhatsApp" */}
                  <div
                    className={`mt-6 mb-6 rounded-2xl px-5 py-4 border ${
                      isHighlighted
                        ? 'bg-[#6CC9F4] border-[#6CC9F4] text-[#0E1745]'
                        : 'bg-[#F2F8FD] border-[#DCEAF6] text-[#16205C]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] opacity-80">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{activeCategory.label} Quote</span>
                    </div>
                    <div className="mt-1 font-display font-extrabold uppercase tracking-tight text-2xl sm:text-[26px] leading-tight">
                      Get Price on WhatsApp
                    </div>
                  </div>

                  {/* Size-specific emphasis note */}
                  <div
                    className={`mb-5 pb-4 border-b text-xs leading-relaxed ${
                      isHighlighted
                        ? 'border-white/15 text-[#D8E6FB]'
                        : 'border-[#E6EFF7] text-[#5C6B82]'
                    }`}
                  >
                    <span
                      className={`font-bold uppercase tracking-[0.1em] mr-1.5 ${
                        isHighlighted ? 'text-[#6CC9F4]' : 'text-[#16205C]'
                      }`}
                    >
                      {activeCategory.label} Focus:
                    </span>
                    {pkg.vehicleFocus[selectedSize]}
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm">
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                            isHighlighted
                              ? 'border-[#6CC9F4] bg-[#6CC9F4]/15 text-[#6CC9F4]'
                              : 'border-[#6CC9F4] bg-[#EDF7FE] text-[#16205C]'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[2.8]" />
                        </span>
                        <span
                          className={
                            isHighlighted ? 'text-white/90' : 'text-[#5C6B82]'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-shine relative z-10 w-full py-4 rounded-xl text-center text-xs font-extrabold uppercase tracking-[0.16em] transition-all whitespace-nowrap ${
                    isHighlighted
                      ? 'bg-[#6CC9F4] text-[#0E1745] hover:bg-[#8CD7F8] shadow-[0_12px_28px_rgba(108,201,244,0.3)]'
                      : 'bg-[#16205C] text-white hover:bg-[#2E3C83]'
                  }`}
                >
                  {pkg.ctaText}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
