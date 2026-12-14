import React, { useState, useEffect } from "react";
import TopNav from "@/components/rise/TopNav";
import HeroSection from "@/components/rise/HeroSection";
import DiscoverySection from "@/components/rise/DiscoverySection";
import PointToBadgeSection from "@/components/rise/PointToBadgeSection";
import SpectrumThemesGrid from "@/components/rise/SpectrumThemesGrid";
import PlatformHubSection from "@/components/rise/PlatformHubSection";
import FooterSection from "@/components/rise/FooterSection";
import CommandSearchModal from "@/components/rise/CommandSearchModal";

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [discoveryTab, setDiscoveryTab] = useState("all");
  const [feedbackToast, setFeedbackToast] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ["top", "how-it-works", "discovery", "themes", "platform"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigateExternal = (label, url) => {
    setFeedbackToast({ label, url });
    setTimeout(() => {
      setFeedbackToast(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1C1E]">
      {/* Accessible Skip to Main Content Link */}
      <a
        href="#maincontent"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-5 focus:py-3 focus:rounded-xl focus:bg-[#003B5C] focus:text-white focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* User Feedback Banner when routing to live rise.mmu.ac.uk pages */}
      {feedbackToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#003B5C] text-white px-4 py-3 rounded-xl shadow-xl border border-[#00A3E0] flex items-center gap-3"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#00B4FF] animate-pulse shrink-0" />
          <div className="text-xs">
            <p className="font-bold">Opening {feedbackToast.label}…</p>
            <p className="text-sky-200 truncate">{feedbackToast.url}</p>
          </div>
        </div>
      )}

      <TopNav
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateExternal={handleNavigateExternal}
        activeSection={activeSection}
      />

      <main id="maincontent" className="flex-1">
        <HeroSection
          onNavigateExternal={handleNavigateExternal}
          onSelectDiscoveryTab={setDiscoveryTab}
        />
        <PointToBadgeSection onNavigateExternal={handleNavigateExternal} />
        <DiscoverySection
          onNavigateExternal={handleNavigateExternal}
          activeTab={discoveryTab}
          onTabChange={setDiscoveryTab}
        />
        <SpectrumThemesGrid onNavigateExternal={handleNavigateExternal} />
        <PlatformHubSection onNavigateExternal={handleNavigateExternal} />
      </main>

      <FooterSection onNavigateExternal={handleNavigateExternal} />

      <CommandSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateExternal={handleNavigateExternal}
      />
    </div>
  );
}