import { HeroSection } from './components/hero-section';
import { UnifiedProgramSection } from './components/unified-program-section';
import { TransformationSection } from './components/transformation-section';
import { VisualResultsSection } from './components/visual-results-section';
import { TestimonialsSection } from './components/testimonials-section';
import { AboutAuthorSection } from './components/about-author-section';
import { ProgramFormatSection } from './components/program-format-section';
import { WhoIsItForSection } from './components/who-is-it-for-section';
import { SafeConditionsSection } from './components/safe-conditions-section';
import { FaqSection } from './components/faq-section';
import { DisclaimerSection } from './components/disclaimer-section';
import React from 'react';

export default function App() {
  return (
    <div className="w-full flex justify-center" style={{ fontFamily: 'Playfair Display' }}>
      <div className="w-full max-w-[400px] px-5">
      <HeroSection />
      <UnifiedProgramSection />
      <TransformationSection />
      <VisualResultsSection />
      <TestimonialsSection />
      <AboutAuthorSection />
      <ProgramFormatSection />
      <WhoIsItForSection />
      <SafeConditionsSection />
      <FaqSection />
      <DisclaimerSection />
      </div>
    </div>
  );
}