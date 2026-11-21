import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import CertificatesSection from "@/components/CertificatesSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-charcoal text-ivory film-grain">
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-charcoal focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Intro Loading Animation (First Visit Only) */}
      <IntroLoader />

      {/* Sticky Header & Navigation */}
      <Navbar />

      {/* Main Single-Page Sections */}
      <main id="main-content">
        {/* 1. Home / Hero (Dark) */}
        <HeroSection />

        {/* 2. About Me (Ivory Sheet) */}
        <AboutSection />

        {/* 3. Education & Activities (Dark Sheet) */}
        <EducationSection />

        {/* 4. Certificates (Ivory Sheet) */}
        <CertificatesSection />

        {/* 5. Skills & Learning (Dark Sheet) */}
        <SkillsSection />

        {/* 6. Projects (Dark Sheet) */}
        <ProjectsSection />

        {/* 7. Contact (Dark Sheet) */}
        <ContactSection />
      </main>

      {/* Precision Footer */}
      <Footer />
    </div>
  );
}
