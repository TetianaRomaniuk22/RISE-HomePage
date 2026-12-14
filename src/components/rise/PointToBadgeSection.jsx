import React, { useState } from "react";
import { Compass, Award, Share2, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { BADGE_TIERS, RISE_LINKS, SIX_THEMES } from "@/data/riseData";
import { EStripeBar } from "./RiseWordmark";

const STEPS = [
  {
    step: "01",
    verb: "Engage",
    title: "Take Part in Activities",
    description:
      "Choose from workshops, guest talks, self-guided study packs, industry certifications, volunteering, or internships — at your own pace with no cut-off between academic years.",
    ctaLabel: "Browse All Categories",
    ctaUrl: RISE_LINKS.allCategories,
    icon: Compass,
    accentHex: "#00A3E0",
    bgTint: "from-sky-50/80 to-white",
  },
  {
    step: "02",
    verb: "Earn",
    title: "Accumulate Rise Points",
    description:
      "Every completed Rise activity awards Rise Points automatically. You can also self-claim points for independent activities outside university such as part-time work, clubs, or volunteering.",
    ctaLabel: "Self-Claim Independent Points",
    ctaUrl: RISE_LINKS.selfClaimPoints,
    icon: Award,
    accentHex: "#7C3AED",
    bgTint: "from-violet-50/80 to-white",
  },
  {
    step: "03",
    verb: "Excel",
    title: "Unlock Badges & Transcript Credit",
    description:
      "Group points within our six themes to earn Bronze (75 pts), Silver (150 pts), and Gold (300 pts) digital badges for LinkedIn — and qualify for official Co-Curricular Transcript Credit.",
    ctaLabel: "Open Your Rise Portfolio",
    ctaUrl: RISE_LINKS.yourPortfolio,
    icon: Share2,
    accentHex: "#D97706",
    bgTint: "from-amber-50/80 to-white",
  },
];

export default function PointToBadgeSection({ onNavigateExternal }) {
  const [selectedTierIndex, setSelectedTierIndex] = useState(2); // Default highlight Gold (300 pts)
  const activeTier = BADGE_TIERS[selectedTierIndex];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="pt-10 lg:pt-12 pb-20 lg:pb-28 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#003B5C]">
            <span className="w-8 h-1 bg-[#00A3E0] rounded-full" aria-hidden="true" />
            <span>The Point-to-Badge Engine</span>
          </div>
          <h2
            id="how-it-works-heading"
            className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1C1E] tracking-tight"
          >
            How RISE Works in Three Clear Steps
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Whether you have one spare hour for a self-study pack or want to complete a summer
            internship, every experience builds your personalised portfolio.
          </p>
        </div>

        {/* 3 Step Cards with E-Stripe Geometry */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.step}
                className={`relative rounded-2xl border border-slate-200 bg-gradient-to-b ${item.bgTint} p-7 sm:p-8 shadow-xs hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div>
                  {/* Top E-stripe bar accent */}
                  <div
                    className="h-1.5 w-16 rounded-full mb-6"
                    style={{ backgroundColor: item.accentHex }}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-start mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-xs"
                      style={{ backgroundColor: item.accentHex }}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-[#1A1C1E] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/80">
                  <a
                    href={item.ctaUrl}
                    onClick={() => onNavigateExternal(item.ctaLabel, item.ctaUrl)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#003B5C] hover:text-[#00A3E0] transition-colors group"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Badge Tier Breakdown & Official Gold Badge Showcase */}
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden shadow-xs">
          <EStripeBar />
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#1A1C1E]">
                How to Earn Bronze, Silver & Gold Digital Badges
              </h3>
              <p className="text-base text-slate-700">
                Select a badge tier below to check the exact point thresholds and activity types
                required on <strong>rise.mmu.ac.uk</strong>:
              </p>

              {/* Accessible Tier Selector Tabs */}
              <div
                role="tablist"
                aria-label="RISE Badge Tiers"
                className="grid grid-cols-3 gap-3 pt-1"
              >
                {BADGE_TIERS.map((t, index) => {
                  const isSelected = selectedTierIndex === index;
                  return (
                    <button
                      key={t.tier}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => setSelectedTierIndex(index)}
                      className={`px-3 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                        isSelected
                          ? "bg-[#003B5C] text-white border-[#003B5C] shadow-sm"
                          : "bg-white text-[#1A1C1E] border-slate-300 hover:border-[#003B5C]"
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-wider opacity-85">
                        {t.tier}
                      </span>
                      <span className="text-lg font-heading font-extrabold whitespace-nowrap">
                        {t.points} pts
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tier Details Box */}
              <div
                role="tabpanel"
                className="p-5 rounded-xl bg-white border border-slate-200 space-y-2.5"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-base font-bold text-[#1A1C1E]">
                    {activeTier.tier} Badge Requirement ({activeTier.points} Rise Points)
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${activeTier.pillClass}`}
                  >
                    {activeTier.points} Points in 1 Theme
                  </span>
                </div>
                <p className="text-base text-slate-700">{activeTier.requirement}</p>
                <p className="text-sm font-semibold text-[#003B5C] flex items-center gap-2 pt-1">
                  <CheckCircle2 className="w-4 h-4 text-[#00A3E0] shrink-0" aria-hidden="true" />
                  <span>{activeTier.highlight}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={RISE_LINKS.themesAndBadgesLearnMore}
                  onClick={() =>
                    onNavigateExternal(
                      "Themes and Badges Full Guide",
                      RISE_LINKS.themesAndBadgesLearnMore
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003B5C] hover:bg-[#002840] text-white text-sm font-bold transition-colors"
                >
                  <span>Read Full Badge Guide on RISE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={RISE_LINKS.coCurricularCredit}
                  onClick={() =>
                    onNavigateExternal("Co-Curricular Credit", RISE_LINKS.coCurricularCredit)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003B5C] hover:underline"
                >
                  <span>Learn about 300-point Transcript Credit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Official Gold Badges from rise.mmu.ac.uk */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Official RISE Digital Badges
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {SIX_THEMES.map((theme) => (
                  <a
                    key={theme.id}
                    href={theme.courseUrl}
                    onClick={() => onNavigateExternal(theme.title, theme.courseUrl)}
                    className="group p-3 rounded-xl border border-slate-200 hover:border-[#00A3E0] bg-slate-50/60 hover:bg-white transition-all flex flex-col items-center text-center"
                  >
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center ring-4 ring-white shadow-md group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: theme.colorHex }}
                      role="img"
                      aria-label={`${theme.title} Rise Digital Badge`}
                    >
                      <Award className="w-10 h-10 text-white" aria-hidden="true" />
                    </div>
                    <span className="mt-2 text-xs font-bold text-[#1A1C1E] group-hover:text-[#003B5C]">
                      {theme.title}
                    </span>
                    <span className="text-[11px] text-slate-600">Explore theme →</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}