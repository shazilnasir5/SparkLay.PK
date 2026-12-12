import React from 'react';

interface MarqueeStripProps {
  items: string[];
  variant?: 'light' | 'dark';
}

export const MarqueeStrip: React.FC<MarqueeStripProps> = ({
  items,
  variant = 'light',
}) => {
  const repeated = [...items, ...items, ...items, ...items];

  if (variant === 'dark') {
    return (
      <div className="marquee-wrapper w-full overflow-hidden border-b border-white/10 py-4 bg-[#141D52]/60">
        <div className="animate-marquee-slow items-center">
          {repeated.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center shrink-0">
              <span className="font-display font-bold uppercase tracking-[0.18em] text-sm sm:text-base text-white/45 px-5">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#6CC9F4]/70 shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="marquee-wrapper w-full overflow-hidden bg-white border-y border-[#E2ECF5] py-5">
      <div className="animate-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span
              className={`font-display font-extrabold uppercase tracking-[0.12em] text-xl sm:text-2xl px-6 ${
                idx % 2 === 0 ? 'text-[#16205C]' : 'text-[#8B99B0]'
              }`}
            >
              {label}
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#6CC9F4] shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
