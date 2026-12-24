import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import CustomCursor from './components/ui/CustomCursor';
import BackToTop from './components/ui/BackToTop';
import ParticleBackdrop from './components/ui/ParticleBackdrop';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import EducationSection from './components/sections/EducationSection';
import CertificationsSection from './components/sections/CertificationsSection';
import ResumeSection from './components/sections/ResumeSection';
import ContactSection from './components/sections/ContactSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#04060D] text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <ParticleBackdrop />
        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <ResumeSection />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
