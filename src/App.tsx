import { MotionConfig } from 'motion/react';
import { Navbar } from './components/navigation/Navbar';
import { ScrollProgress } from './components/navigation/ScrollProgress';
import { HeroSection } from './components/hero/HeroSection';
import { IntroSection } from './components/about/IntroSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { AboutSection } from './components/about/AboutSection';
import { EducationSection } from './components/education/EducationSection';
import { SkillsSection } from './components/education/SkillsSection';
import { IeltsSection } from './components/education/IeltsSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/contact/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0E0E10] text-[#141311] selection:bg-[#B08D64] selection:text-[#0E0E10]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F4F2ED]"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <IntroSection />
          <ProjectsSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <IeltsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
