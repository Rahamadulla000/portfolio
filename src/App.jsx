import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationCertificationsSection } from './components/sections/EducationCertificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationCertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
