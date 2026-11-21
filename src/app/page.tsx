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
    <div className="relative min-h-screen overflow-x-hidden bg-[#191C20] text-[#F7F8FA]">
      {/* Intro Loading Animation */}
      <IntroLoader />

      {/* Sticky Header & Navigation */}
      <Navbar />

      {/* Main Single-Page Sections */}
      <main>
        {/* 1. Home / Hero */}
        <HeroSection />

        {/* 2. About Me */}
        <AboutSection />

        {/* 3. Education & Activities */}
        <EducationSection />

        {/* 4. Certificates */}
        <CertificatesSection />

        {/* 5. Skills & Learning */}
        <SkillsSection />

        {/* 6. Projects */}
        <ProjectsSection />

        {/* 7. Contact */}
        <ContactSection />
      </main>

      {/* Precision Footer */}
      <Footer />
    </div>
  );
}
