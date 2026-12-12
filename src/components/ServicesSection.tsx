import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/sparklayData';
import { ServiceIcon } from './ServiceIcon';

interface ServicesSectionProps {
  highlightedServiceNum?: string | null;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  highlightedServiceNum,
}) => {
  const [activeNum, setActiveNum] = useState<string>('01');

  useEffect(() => {
    if (highlightedServiceNum) {
      setActiveNum(highlightedServiceNum);
    }
  }, [highlightedServiceNum]);

  return (
    <section
      id="services"
      className="relative bg-[#F2F9FE] py-20 lg:py-32 overflow-hidden"
    >
      {/* Large edge watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-extrabold text-[150px] sm:text-[220px] leading-none text-[#16205C]/[0.03] absolute -left-4 sm:-left-8 top-8 sm:top-10"
      >
        07
      </span>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-14">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#35AFE8] mb-3">
              · OUR SERVICES
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[56px] leading-[0.94] text-[#16205C]">
              PRECISION CARE FOR{' '}
              <span className="text-[#45BBE9]">EVERY SURFACE</span>
            </h2>
          </div>

          <div className="font-display font-bold uppercase tracking-[0.16em] text-xl sm:text-2xl text-[#16205C]/70 tabular-nums">
            07 SERVICES
          </div>
        </div>

        {/* Full-width horizontal white rows */}
        <div className="flex flex-col gap-8 md:gap-6">
          {SERVICES.map((service, index) => {
            const isActive = activeNum === service.num;

            return (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setActiveNum(service.num)}
                onFocus={() => setActiveNum(service.num)}
                onClick={() => setActiveNum(service.num)}
                className={`group relative bg-white rounded-2xl border transition-all duration-300 px-5 sm:px-8 py-6 sm:py-7 cursor-pointer ${
                  isActive
                    ? 'border-[#6CC9F4] shadow-[0_20px_50px_rgba(22,32,92,0.1)]'
                    : 'border-[#DCEAF6] hover:border-[#6CC9F4]'
                }`}
              >
                {/* Left cyan bar on active/hover */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-4 bottom-4 w-1.5 rounded-r-full bg-[#6CC9F4] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />

                {/* Pop-in tilted photo thumbnail overlapping top edge (visible on both mobile & desktop) */}
                <div
                  className={`absolute -top-6 right-4 sm:-top-8 sm:right-24 md:-top-9 md:right-28 lg:right-36 w-24 h-16 sm:w-32 sm:h-20 md:w-36 md:h-24 rounded-xl overflow-hidden border-[3px] border-white shadow-[0_14px_30px_rgba(6,9,30,0.22)] transition-all duration-300 pointer-events-none z-20 ${
                    isActive
                      ? 'opacity-100 translate-y-0 -rotate-3 scale-100'
                      : 'opacity-0 translate-y-3 rotate-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:-rotate-3 group-hover:scale-100'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Giant ghost number behind right side */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display font-extrabold text-[72px] sm:text-[106px] leading-none text-[#16205C]/[0.04] absolute right-4 sm:right-6 top-1/2 -translate-y-1/2"
                >
                  {service.num}
                </span>

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left & Middle Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 flex-1 min-w-0">
                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className={`font-display font-extrabold text-4xl sm:text-5xl leading-none tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'text-[#2E3C83]'
                            : 'text-[#CBD5E1] group-hover:text-[#2E3C83]'
                        }`}
                      >
                        {service.num}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#6CC9F4] text-[#0E1745]'
                            : 'bg-[#EDF5FC] text-[#5C6B82] group-hover:bg-[#6CC9F4] group-hover:text-[#0E1745]'
                        }`}
                      >
                        {service.tag}
                      </span>
                    </div>

                    <div className="min-w-0 max-w-xl">
                      <h3 className="font-display font-bold uppercase tracking-tight text-2xl sm:text-[28px] text-[#16205C] leading-tight">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#5C6B82] line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Actions: Quote Button + Icon Tile */}
                  <div className="flex items-center justify-between lg:justify-end gap-4 sm:gap-5 shrink-0">
                    <a
                      href={buildWhatsAppUrl(service.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-lg text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-300 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#16205C] text-white border border-[#16205C]'
                          : 'bg-white text-[#16205C] border border-[#CBD9E8] group-hover:bg-[#16205C] group-hover:text-white group-hover:border-[#16205C]'
                      }`}
                    >
                      <span>GET A QUOTE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                        isActive
                          ? 'bg-[#16205C] text-[#6CC9F4] -rotate-6 scale-105 shadow-md'
                          : 'bg-[#E9F4FD] text-[#2E3C83] group-hover:bg-[#16205C] group-hover:text-[#6CC9F4] group-hover:-rotate-6'
                      }`}
                    >
                      <ServiceIcon icon={service.icon} className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
