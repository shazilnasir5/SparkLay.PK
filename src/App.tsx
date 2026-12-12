/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ServicesSection } from './components/ServicesSection';
import { CtaBanner } from './components/CtaBanner';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { MARQUEE_PRIMARY } from './data/sparklayData';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [highlightedServiceNum, setHighlightedServiceNum] = useState<string | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#5C6B82]">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      <Navbar onSelectService={(num) => setHighlightedServiceNum(num)} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <MarqueeStrip items={MARQUEE_PRIMARY} variant="light" />
        <ServicesSection highlightedServiceNum={highlightedServiceNum} />
        <CtaBanner />
        <ProcessSection />
        <PricingSection />
        <GallerySection />
        <ReviewsSection />
        <BookingSection />
      </main>

      <Footer />
    </div>
  );
}
