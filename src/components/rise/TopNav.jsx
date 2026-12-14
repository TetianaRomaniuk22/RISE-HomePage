import React, { useState } from "react";
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  LogIn,
  Compass,
  FileBadge,
  Briefcase,
  HeartHandshake,
  Users,
  Cpu,
  Lightbulb,
  Globe,
  Sparkles,
  Leaf,
  Palette,
  Scale,
  HeartPulse,
  FlaskConical,
} from "lucide-react";
import { RISE_LINKS, SIX_THEMES, FACULTIES } from "@/data/riseData";
import { RiseWordmark, EStripeBar } from "./RiseWordmark";

const OPPORTUNITIES_MENU = [
  {
    title: "Courses & Certifications",
    subtitle: "Learn new skills & get certified",
    url: RISE_LINKS.coursesAndCertifications,
    Icon: FileBadge,
  },
  {
    title: "Internships & Placements",
    subtitle: "Gain work experience with employers",
    url: RISE_LINKS.internships,
    Icon: Briefcase,
  },
  {
    title: "Volunteering",
    subtitle: "Support communities & make an impact",
    url: RISE_LINKS.volunteering,
    Icon: HeartHandshake,
  },
  {
    title: "Self-Guided Activities",
    subtitle: "Independent study & online tasks",
    url: RISE_LINKS.selfGuidedActivity,
    Icon: Compass,
  },
];

const THEME_MENU_META = {
  community: {
    subtitle: "Civic projects & social impact",
    Icon: Users,
  },
  digital: {
    subtitle: "Tech fluency, coding & AI skills",
    Icon: Cpu,
  },
  enterprise: {
    subtitle: "Leadership, innovation & startups",
    Icon: Lightbulb,
  },
  internationalisation: {
    subtitle: "Languages & global perspectives",
    Icon: Globe,
  },
  "self-effectiveness": {
    subtitle: "Resilience, reflection & growth",
    Icon: Sparkles,
  },
  sustainability: {
    subtitle: "Climate action & green leadership",
    Icon: Leaf,
  },
};

const FACULTY_MENU_META = {
  "arts-humanities": {
    label: "Arts & Humanities",
    subtitle: "Creative briefs, culture & workshops",
    Icon: Palette,
  },
  "business-law": {
    label: "Business & Law",
    subtitle: "Commercial clinics & leadership talks",
    Icon: Scale,
  },
  "health-education": {
    label: "Health & Education",
    subtitle: "Wellbeing & educator placements",
    Icon: HeartPulse,
  },
  "science-engineering": {
    label: "Science & Engineering",
    subtitle: "STEM hackathons & lab sessions",
    Icon: FlaskConical,
  },
};

const FACULTY_DISPLAY_NAMES = {
  "arts-humanities": "Arts & Humanities",
  "business-law": "Business & Law",
  "health-education": "Health & Education",
  "science-engineering": "Science & Engineering",
};

export default function TopNav({ onOpenSearch, onNavigateExternal, activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-2xs">
      <EStripeBar />

      {/* Main White Navbar */}
      <nav
        aria-label="Primary RISE Navigation"
        className="w-full px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4"
      >
        {/* Left: MMU Logo + RISE Logo */}
        <a
          href="#top"
          className="flex items-center gap-3.5 rounded-lg py-1 pr-2 shrink-0"
          aria-label="RISE at Manchester Metropolitan University — Back to top"
        >
          <img
            src={RISE_LINKS.mmuLogo}
            alt="Manchester Metropolitan University"
            className="h-12 lg:h-[52px] w-auto object-contain hidden sm:block"
          />
          <RiseWordmark size="lg" showUniversity={false} />
        </a>

        {/* Right: 4 Navigation Links + Search + Log In */}
        <div className="flex flex-1 items-center justify-end gap-2.5">
          {/* Desktop Navigation Links aligned to the left, next to the logo */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 mr-auto ml-6">
            {/* Home */}
            <a
              href="#top"
              onClick={closeMenus}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeSection === "top"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              Home
            </a>

            {/* Opportunities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("opportunities")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#discovery"
                onClick={() => setOpenDropdown(null)}
                aria-expanded={openDropdown === "opportunities"}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                  activeSection === "discovery"
                    ? "bg-sky-50 text-[#0B1E36]"
                    : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
                }`}
              >
                <span>Opportunities</span>
                <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
              </a>

              {openDropdown === "opportunities" && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xl p-2.5 space-y-1">
                    {OPPORTUNITIES_MENU.map(({ title, subtitle, url, Icon }) => (
                      <a
                        key={title}
                        href={url}
                        onClick={() => {
                          onNavigateExternal(title, url);
                          closeMenus();
                        }}
                        className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl hover:bg-[#ECF5FF] transition-colors group"
                      >
                        <Icon
                          className="w-6 h-6 text-slate-500 group-hover:text-slate-600 shrink-0 stroke-[1.75]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-[15px] font-bold text-[#1A1C1E] leading-snug">
                            {title}
                          </span>
                          <span className="block text-[13px] text-slate-600 leading-snug mt-0.5">
                            {subtitle}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Themes & Badges Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("themes")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#themes"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "themes"}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                activeSection === "themes"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              <span>Themes & Badges</span>
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "themes" && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xl p-2.5 space-y-1">
                  {SIX_THEMES.map((theme) => {
                    const meta = THEME_MENU_META[theme.id] || {
                      subtitle: "Explore activities & earn badges",
                      Icon: Compass,
                    };
                    const ThemeIcon = meta.Icon;
                    return (
                      <a
                        key={theme.id}
                        href={theme.courseUrl}
                        onClick={() => {
                          onNavigateExternal(theme.title, theme.courseUrl);
                          closeMenus();
                        }}
                        className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl hover:bg-[#ECF5FF] transition-colors group"
                      >
                        <ThemeIcon
                          className="w-6 h-6 text-slate-500 group-hover:text-slate-600 shrink-0 stroke-[1.75]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="flex items-center gap-2 text-[15px] font-bold text-[#1A1C1E] leading-snug">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: theme.colorHex }}
                              aria-hidden="true"
                            />
                            <span>{theme.title}</span>
                          </span>
                          <span className="block text-[13px] text-slate-600 leading-snug mt-0.5">
                            {meta.subtitle}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 2. Faculties Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("faculties")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#faculties"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "faculties"}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                activeSection === "faculties"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              <span>Faculties</span>
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "faculties" && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xl p-2.5 space-y-1">
                  {FACULTIES.map((faculty) => {
                    const meta = FACULTY_MENU_META[faculty.id] || {
                      label: faculty.name,
                      subtitle: "Faculty events & resources",
                      Icon: Compass,
                    };
                    const FacultyIcon = meta.Icon;
                    return (
                      <a
                        key={faculty.id}
                        href={faculty.tagUrl}
                        onClick={() => {
                          onNavigateExternal(meta.label, faculty.tagUrl);
                          closeMenus();
                        }}
                        className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl hover:bg-[#ECF5FF] transition-colors group"
                      >
                        <FacultyIcon
                          className="w-6 h-6 text-slate-500 group-hover:text-slate-600 shrink-0 stroke-[1.75]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-[15px] font-bold text-[#1A1C1E] leading-snug">
                            {meta.label}
                          </span>
                          <span className="block text-[13px] text-slate-600 leading-snug mt-0.5">
                            {meta.subtitle}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-start px-3.5 h-10 w-[104px] rounded-xl border border-[#E5E7EB] bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
            aria-label="Open search palette"
            title="Search"
          >
            <Search className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
          </button>

          <a
            href={RISE_LINKS.login}
            onClick={() => onNavigateExternal("Moodle Log In", RISE_LINKS.login)}
            className="inline-flex items-center justify-center gap-2 h-10 w-[104px] rounded-xl bg-[#00A3E0] hover:bg-[#00B4FF] text-slate-950 text-sm font-bold shadow-2xs transition-colors"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Log In</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2.5 rounded-xl border border-[#E5E7EB] text-[#1A1C1E] hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E5E7EB] bg-white px-4 pt-4 pb-6 space-y-5 max-h-[82vh] overflow-y-auto shadow-xl"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Opportunities
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {OPPORTUNITIES_MENU.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  onClick={() => {
                    onNavigateExternal(item.title, item.url);
                    closeMenus();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                >
                  <span className="truncate">{item.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={RISE_LINKS.selfClaimPoints}
              onClick={() => {
                onNavigateExternal("Claim Points", RISE_LINKS.selfClaimPoints);
                closeMenus();
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm font-bold text-[#0B1E36]"
            >
              <span>Claim Points</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={RISE_LINKS.yourPortfolio}
              onClick={() => {
                onNavigateExternal("My Portfolio", RISE_LINKS.yourPortfolio);
                closeMenus();
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-100 border border-[#E5E7EB] text-sm font-bold text-[#1A1C1E]"
            >
              <span>My Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Themes & Badges
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {SIX_THEMES.map((theme) => (
                <a
                  key={theme.id}
                  href={theme.courseUrl}
                  onClick={() => {
                    onNavigateExternal(theme.title, theme.courseUrl);
                    closeMenus();
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: theme.colorHex }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{theme.title}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Faculties
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {FACULTIES.map((f) => {
                const displayLabel = FACULTY_DISPLAY_NAMES[f.id] || f.name;
                return (
                  <a
                    key={f.id}
                    href={f.tagUrl}
                    onClick={() => {
                      onNavigateExternal(displayLabel, f.tagUrl);
                      closeMenus();
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                  >
                    <span>{displayLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>
      )}
    </header>
  );
}