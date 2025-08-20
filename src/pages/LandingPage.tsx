import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import FeaturesSection from '../sections/FeaturesSection';
import PurposeSection from '../sections/PurposeSection';
import StepsSection from '../sections/StepsSection';
import FooterSection from '../sections/FooterSection';

interface LandingPageProps {
  scrollY: number;
}

const LandingPage: React.FC<LandingPageProps> = ({ scrollY }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  return (
    <div ref={containerRef} className="relative">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-blue-500 z-50"
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
      />

      {/* Sections */}
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <PurposeSection />
      <StepsSection />
      <FooterSection />
    </div>
  );
};

export default LandingPage;