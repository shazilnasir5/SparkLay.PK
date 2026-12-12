import React from 'react';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/sparklayData';

export const CtaBanner: React.FC = () => {
  const inspectionUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum SparkLay.PK! I would like to book an at-home service with your free vehicle inspection.'
  );

  return (
    <section className="bg-navy-gradient text-white py-12 sm:py-14 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#6CC9F4]/15 blur-3xl"
      />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6CC9F4] mb-1.5">
            · ZERO SURPRISES GUARANTEE
          </p>
          <h3 className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-4xl text-white">
            EVERY BOOKING INCLUDES{' '}
            <span className="text-[#6CC9F4]">FREE VEHICLE INSPECTION</span>
          </h3>
        </div>

        <a
          href={inspectionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#6CC9F4] text-[#0E1745] text-xs font-extrabold uppercase tracking-[0.15em] shadow-[0_12px_30px_rgba(108,201,244,0.35)] hover:bg-[#8AD6F8] transition-all whitespace-nowrap shrink-0"
        >
          <span>BOOK ON WHATSAPP</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
