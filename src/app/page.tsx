import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import LogSection from "@/components/LogSection";
import TargetSection from "@/components/TargetSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import { LanguageProvider } from "@/i18n/LanguageProvider";

export default function Home() {
  return (
    <LanguageProvider>
    <div className="relative min-h-screen overflow-x-hidden bg-charcoal text-ivory film-grain">
      {/* Intro loading runs once per full page load */}
      <IntroLoader />

      <div data-intro-content>
        <SkipLink />

        {/* Sticky Header & Navigation */}
        <Navbar />

        {/* Main Single-Page Sections */}
        <main id="main-content">
          {/* 1. Home / Hero (Dark) */}
          <HeroSection />

          {/* 2. About */}
          <AboutSection />

          {/* 3. Journey */}
          <EducationSection />
          {/* 4. Developer Log */}
          <LogSection />
          {/* 5. Development Targets */}
          <TargetSection />
          {/* 6. Contact */}
          <ContactSection />
        </main>

        {/* Precision Footer */}
        <Footer />
      </div>
    </div>
    </LanguageProvider>
  );
}
