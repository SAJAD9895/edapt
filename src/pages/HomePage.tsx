import { useEffect } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { StatsSection } from '../components/sections/StatsSection';
import { MissionSection } from '../components/sections/MissionSection';
import { ProfessionalProgramsSection } from '../components/sections/ProfessionalProgramsSection';
import { WorkshopsSection } from '../components/sections/WorkshopsSection';
import { HelloAISection } from '../components/sections/HelloAISection';
import { AILabsShowcaseSection } from '../components/sections/AILabsShowcaseSection';
import { BookShowcaseSection } from '../components/sections/BookShowcaseSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { InsightsSection } from '../components/sections/InsightsSection';
import { FAQSection } from '../components/sections/FAQSection';
import { FinalCTASection } from '../components/sections/FinalCTASection';

export function HomePage() {
  useEffect(() => {
    document.title = 'EDAPT — Empowering People and Businesses for the AI Era';
  }, []);

  return (
    <>
      <HeroSection />
      <StatsSection />
      <MissionSection />
      <ProfessionalProgramsSection />
      <WorkshopsSection />
      <HelloAISection />
      <AILabsShowcaseSection />
      <BookShowcaseSection />
      <TestimonialsSection />
      <InsightsSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
