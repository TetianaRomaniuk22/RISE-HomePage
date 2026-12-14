import React from "react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
} from "lucide-react";
import { Image } from "@/components/ui/image";
import { RISE_LINKS, SIX_THEMES } from "@/data/riseData";

export default function HeroSection({ onNavigateExternal, onSelectDiscoveryTab }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-white pt-8 pb-10 lg:pt-12 lg:pb-12 border-b border-slate-200"
    >
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(203 213 225 / 0.65) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-stretch">
          {/* Left Column (7 cols): Immediate Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <h1
              id="hero-heading"
              className="font-heading font-extrabold text-[#1A1C1E] tracking-tight text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.08] lg:-mt-3"
            >
              Beyond Your Degree.{" "}
              <span className="text-[#003B5C]">
                Earn Points,
              </span>{" "}
              <span className="text-[#0B1E36]">Collect Badges.</span>
            </h1>

            <p className="text-lg sm:text-[1.1875rem] text-slate-600 leading-relaxed w-full text-justify font-normal tracking-[-0.01em]">
              Build skills alongside your degree through workshops, industry certifications,
              volunteering, and placements. Earn{" "}
              <span className="font-semibold text-[#1A1C1E]">Rise Points</span>, unlock shareable{" "}
              <span className="font-semibold text-[#1A1C1E]">Digital Badges</span> for LinkedIn,
              and gain{" "}
              <span>official university transcript credit</span>
              .
            </p>

            {/* Primary & Secondary Action-Oriented CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#discovery"
                onClick={() => onSelectDiscoveryTab?.("event")}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#0B1E36] hover:bg-[#003B5C] text-white font-bold text-base sm:text-lg shadow-md hover:shadow-lg transition-all"
              >
                <span>Upcoming Events →</span>
              </a>

              <a
                href="#discovery"
                onClick={() => onSelectDiscoveryTab?.("course")}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#1A1C1E] border-2 border-[#E5E7EB] hover:border-[#0B1E36] font-bold text-base sm:text-lg transition-colors"
              >
                <span>Explore Courses →</span>
              </a>
            </div>

            {/* Three fast facts for first-time cognitive clarity */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Key benefits of RISE">
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1A1C1E]">
                  Work at your own pace, all year
                </span>
              </li>
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#7C3AED] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1A1C1E]">
                  6 themed Bronze, Silver & Gold badges
                </span>
              </li>
              <li className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1A1C1E]">
                  300 pts = Co-Curricular Credit
                </span>
              </li>
            </ul>

            <div className="pt-5 border-t border-slate-200 flex items-center text-sm">
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#1A1C1E] hover:underline"
              >
                See how RISE works ↓
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Static Visual + Dynamic Badge Stack Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              {/* Campus Photography with Cinematic Naturalism */}
              <div className="relative h-64 sm:h-72 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={RISE_LINKS.heroImage}
                  alt="Manchester Metropolitan University students collaborating in a modern learning studio"
                  className="w-full h-full object-cover"
                  fittingType="fill"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#00A3E0] text-slate-950 px-2.5 py-0.5 rounded-md mb-1">
                      Experiential Learning
                    </span>
                    <p className="text-base font-bold leading-snug">
                      Build your portfolio across 6 career-ready themes
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Badge Stack Overview */}
              <div className="p-5 sm:p-6 space-y-4 bg-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#1A1C1E] flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#00A3E0]" aria-hidden="true" />
                      The RISE Point-to-Badge Ladder
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Group points in any theme to unlock verifiable digital badges
                    </p>
                  </div>
                  <a
                    href={RISE_LINKS.themesAndBadgesLearnMore}
                    onClick={() =>
                      onNavigateExternal(
                        "Badges Guide",
                        RISE_LINKS.themesAndBadgesLearnMore
                      )
                    }
                    className="text-xs font-bold text-[#003B5C] hover:underline inline-flex items-center gap-1"
                  >
                    Badge Rules
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Milestone progress visual */}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 rounded-2xl bg-[#FDF6F0] border-2 border-[#C87D4B] flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8C4619] bg-[#F3DFCE] px-2 py-0.5 rounded-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B8652E]" />
                        Bronze
                      </span>
                      <div className="mt-2 flex items-baseline gap-1 text-[#1A1C1E]">
                        <span className="text-2xl font-heading font-extrabold tracking-tight">
                          75
                        </span>
                        <span className="text-xs font-semibold text-slate-500">pts</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-snug font-medium">
                      Self-study or any activity
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border-2 border-[#94A3B8] flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#334155] bg-[#E2E8F0] px-2 py-0.5 rounded-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#64748B]" />
                        Silver
                      </span>
                      <div className="mt-2 flex items-baseline gap-1 text-[#1A1C1E]">
                        <span className="text-2xl font-heading font-extrabold tracking-tight">
                          150
                        </span>
                        <span className="text-xs font-semibold text-slate-500">pts</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-snug font-medium">
                      Includes 50 interactive pts
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border-2 border-[#EAB308] flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#854D0E] bg-[#FEF08A] px-2 py-0.5 rounded-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CA8A04]" />
                        Gold
                      </span>
                      <div className="mt-2 flex items-baseline gap-1 text-[#1A1C1E]">
                        <span className="text-2xl font-heading font-extrabold tracking-tight">
                          300
                        </span>
                        <span className="text-xs font-semibold text-slate-500">pts</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Direct Theme Pills */}
                <div className="pt-3.5 border-t border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Explore by Theme
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SIX_THEMES.map((theme) => (
                      <a
                        key={theme.id}
                        href={theme.courseUrl}
                        onClick={() => onNavigateExternal(theme.title, theme.courseUrl)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 shadow-2xs transition-all"
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: theme.colorHex }}
                          aria-hidden="true"
                        />
                        <span>{theme.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}