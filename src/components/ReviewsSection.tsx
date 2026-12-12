import React, { useState } from 'react';
import { Star, Play, X, CheckCircle2 } from 'lucide-react';
import { REVIEWS, IMAGES, buildWhatsAppUrl } from '../data/sparklayData';

export const ReviewsSection: React.FC = () => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section
      id="reviews"
      className="relative bg-[#EDF2F7] py-20 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#35AFE8] mb-3">
              · CLIENT REVIEWS
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-5xl xl:text-[54px] leading-[0.94] text-[#16205C]">
              WHAT OUR CLIENTS{' '}
              <span className="block text-[#45BBE9]">ARE SAYING</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#5C6B82] max-w-md">
              Car owners across Islamabad and Rawalpindi trust SparkLay.PK in
              their driveways every week — from family daily drivers to luxury
              showpieces.
            </p>

            {/* Split Rating Card */}
            <div className="mt-8 flex sm:inline-flex w-full sm:w-auto rounded-2xl overflow-hidden shadow-[0_18px_42px_rgba(22,32,92,0.14)] border border-[#DCE5F0]">
              <div className="bg-[#16205C] text-white px-5 sm:px-6 py-5 flex flex-col items-center justify-center min-w-[104px] sm:min-w-[116px]">
                <span className="font-display font-extrabold text-4xl sm:text-5xl leading-none tabular-nums">
                  5.0
                </span>
                <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6CC9F4]">
                  REVIEWS
                </span>
              </div>
              <div className="bg-white px-5 sm:px-6 py-5 flex-1 sm:flex-initial flex flex-col justify-center">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#16205C]">
                  GOOGLE REVIEWS
                </span>
                <div className="flex items-center gap-1 mt-2">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#F5A623] text-[#F5A623]"
                    />
                  ))}
                </div>
                <span className="mt-1.5 text-xs font-medium text-[#5C6B82]">
                  Verified Twin-City Clients
                </span>
              </div>
            </div>

            {/* Watch Video Review Trigger */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="group inline-flex items-center gap-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#16205C] hover:text-[#2E3C83] cursor-pointer"
              >
                <span className="w-12 h-12 rounded-full bg-[#16205C] text-[#6CC9F4] group-hover:bg-[#6CC9F4] group-hover:text-[#0E1745] flex items-center justify-center shadow-[0_10px_24px_rgba(22,32,92,0.22)] transition-all">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <span className="border-b-2 border-[#6CC9F4] pb-0.5">
                  WATCH VIDEO REVIEW
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Stacking Review Cards on Scroll */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 pb-4 lg:pb-8">
            {REVIEWS.map((rev, idx) => {
              const topOffsets = [
                'lg:top-24',
                'lg:top-28',
                'lg:top-32',
                'lg:top-36',
              ];
              return (
                <article
                  key={rev.id}
                  className={`lg:sticky ${topOffsets[idx] || 'lg:top-28'} bg-white rounded-3xl p-6 sm:p-9 border border-[#DCE5F0] shadow-[0_18px_45px_rgba(22,32,92,0.08)] transition-transform duration-300`}
                >
                  {/* 5 Gold Stars */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating }).map((_, s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 fill-[#F5A623] text-[#F5A623]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C6B82]">
                      {rev.car}
                    </span>
                  </div>

                  {/* Italic serif quote */}
                  <blockquote className="font-serif-italic text-base sm:text-xl leading-[1.6] text-[#16205C]">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>

                  {/* Footer */}
                  <div className="mt-6 sm:mt-7 pt-5 border-t border-[#EDF2F7] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#E8F4FD] text-[#16205C] font-display font-bold text-lg flex items-center justify-center shrink-0">
                        {rev.initials}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#16205C]">
                          {rev.name}
                        </div>
                        <div className="text-xs text-[#5C6B82]">
                          Google review · {rev.area}
                        </div>
                      </div>
                    </div>

                    <span className="px-3.5 py-1.5 rounded-full bg-[#F2F8FD] text-[#2E3C83] text-[11px] font-bold uppercase tracking-[0.12em]">
                      {rev.servicePill}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Video Review Story Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Client transformation highlight"
          className="fixed inset-0 z-50 bg-[#06091E]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="bg-[#16205C] text-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#6CC9F4]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6CC9F4]">
                  · CLIENT SPOTLIGHT · SECTOR F-7, ISLAMABAD
                </p>
                <h3 className="font-display font-bold uppercase text-xl text-white mt-0.5">
                  DEEP CLEANING &amp; POLISHING WALKAROUND
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close review modal"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={IMAGES.aboutDetailing}
                alt="Client car gleaming in driveway after SparkLay detailing package"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1745] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex items-center gap-2 text-xs font-semibold text-[#6CC9F4]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Full customer reels &amp; before/after stories available on @sparklay_carwash
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <p className="font-serif-italic text-lg text-white/95 leading-relaxed">
                &ldquo;Took their detailing package with deep cleaning and
                polishing — the team made it look brand new. Truly effortless
                at-home service and already recommended SparkLay to friends and
                family.&rdquo;
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold text-white/70">
                  Zainab &amp; Hamza Tariq · Hyundai Sonata N Line
                </span>
                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum SparkLay.PK! I saw your client review and want to book the Deep Detailing & Polishing package.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine px-5 py-2.5 rounded-lg bg-[#6CC9F4] text-[#0E1745] text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  Book Same Package
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
