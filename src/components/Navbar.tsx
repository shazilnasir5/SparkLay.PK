import React, { useEffect, useState, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  SERVICES,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  buildWhatsAppUrl,
  ServiceItem,
} from '../data/sparklayData';
import { ServiceIcon } from './ServiceIcon';

interface NavbarProps {
  onSelectService?: (serviceNum: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'services', label: 'SERVICES', href: '#services', hasDropdown: true },
  { id: 'process', label: 'PROCESS', href: '#process' },
  { id: 'packages', label: 'PACKAGES', href: '#packages' },
  { id: 'gallery', label: 'GALLERY', href: '#gallery' },
  { id: 'reviews', label: 'REVIEWS', href: '#reviews' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onSelectService }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handleOpenDropdown = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setServicesOpen(true);
  };

  const handleCloseDropdown = () => {
    hoverTimerRef.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const handleServicePick = (service: ServiceItem) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    onSelectService?.(service.num);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum SparkLay.PK! I would like to book an at-home car detailing service.'
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled
          ? 'bg-[#1B276B]/95 backdrop-blur-md shadow-[0_10px_30px_rgba(6,9,30,0.28)]'
          : 'bg-gradient-to-r from-[#2E3C83] via-[#223073] to-[#16205C]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CC9F4] rounded-md py-1"
          aria-label="SparkLay.PK Home"
        >
          <BrandLogo size="md" />
        </a>

        {/* Center-Right: Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            if (link.hasDropdown) {
              return (
                <div
                  key={link.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={handleOpenDropdown}
                  onMouseLeave={handleCloseDropdown}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (window.innerWidth >= 1024 && !servicesOpen) {
                        e.preventDefault();
                        setServicesOpen(true);
                      } else {
                        setServicesOpen(false);
                      }
                    }}
                    aria-expanded={servicesOpen}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'bg-[#6CC9F4] text-[#0E1745] shadow-[0_0_20px_rgba(108,201,244,0.5)]'
                        : 'text-white/90 hover:text-[#6CC9F4]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </a>

                  {/* Wide white rounded dropdown: two-column grid of all services */}
                  {servicesOpen && (
                    <div
                      onMouseEnter={handleOpenDropdown}
                      onMouseLeave={handleCloseDropdown}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[600px] z-50"
                    >
                      <div className="bg-white rounded-2xl shadow-[0_24px_60px_rgba(6,9,30,0.28)] border border-[#DCE8F5] p-5">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EDF2F7]">
                          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2E3C83]">
                            · AT-HOME DETAILING SERVICES
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C6B82]">
                            07 SPECIALTIES
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {SERVICES.map((srv) => (
                            <button
                              key={srv.num}
                              type="button"
                              onClick={() => handleServicePick(srv)}
                              className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F2F9FE] transition-colors text-left cursor-pointer"
                            >
                              <div className="w-10 h-10 rounded-lg bg-[#E6F4FD] text-[#2E3C83] group-hover:bg-[#16205C] group-hover:text-[#6CC9F4] flex items-center justify-center shrink-0 transition-colors">
                                <ServiceIcon icon={srv.icon} className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5C6B82]">
                                  {srv.num} · {srv.tag}
                                </div>
                                <div className="text-sm font-bold text-[#16205C] group-hover:text-[#2E3C83] truncate">
                                  {srv.title}
                                </div>
                                <p className="text-xs text-[#5C6B82] line-clamp-1 mt-0.5">
                                  {srv.shortDesc}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#6CC9F4] text-[#0E1745] shadow-[0_0_20px_rgba(108,201,244,0.5)]'
                    : 'text-white/90 hover:text-[#6CC9F4]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Far Right: Three outlined circular social icons + Mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SparkLay.PK on Instagram"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book SparkLay.PK on WhatsApp"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all duration-200"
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
              aria-label="SparkLay.PK on Facebook"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all duration-200"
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

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:text-[#6CC9F4] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#121B4D] border-t border-white/10 px-5 py-5 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              if (link.hasDropdown) {
                return (
                  <div key={link.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#6CC9F4] text-[#0E1745]'
                          : 'text-white/90 hover:bg-white/5 hover:text-[#6CC9F4]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-2 mb-1 bg-white rounded-2xl p-3 grid grid-cols-1 gap-1.5 shadow-lg">
                        {SERVICES.map((srv) => (
                          <button
                            key={srv.num}
                            type="button"
                            onClick={() => handleServicePick(srv)}
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F2F9FE] text-left cursor-pointer"
                          >
                            <div className="w-9 h-9 rounded-lg bg-[#E6F4FD] text-[#2E3C83] flex items-center justify-center shrink-0">
                              <ServiceIcon icon={srv.icon} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5C6B82]">
                                {srv.num} · {srv.tag}
                              </div>
                              <div className="text-sm font-bold text-[#16205C] truncate">
                                {srv.title}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                    isActive
                      ? 'bg-[#6CC9F4] text-[#0E1745]'
                      : 'text-white/90 hover:bg-white/5 hover:text-[#6CC9F4]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white/70">
              Islamabad &amp; Rawalpindi
            </span>
            <div className="flex items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SparkLay.PK on Instagram"
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book SparkLay.PK on WhatsApp"
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all"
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
                aria-label="SparkLay.PK on Facebook"
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#6CC9F4] hover:bg-[#6CC9F4] hover:text-[#0E1745] transition-all"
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
        </div>
      )}
    </header>
  );
};
