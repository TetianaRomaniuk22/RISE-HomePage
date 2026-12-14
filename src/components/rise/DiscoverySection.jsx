import React, { useState } from "react";
import { ArrowUpRight, BookOpen, Users } from "lucide-react";
import { SIX_THEMES } from "@/data/riseData";

const theme = (id) => SIX_THEMES.find((t) => t.id === id);

// Browse-by-theme entries that link to the real RISE course and event categories.
const DISCOVERY_ITEMS = [
  { kind: "course", t: theme("digital"), blurb: "Build digital skills with self-study packs and certifications." },
  { kind: "event", t: theme("enterprise"), blurb: "Join workshops and guest talks on leadership and enterprise." },
  { kind: "course", t: theme("sustainability"), blurb: "Explore climate action and sustainability at your own pace." },
  { kind: "event", t: theme("community"), blurb: "Get involved in community projects, talks and volunteering." },
  { kind: "course", t: theme("self-effectiveness"), blurb: "Grow your confidence, communication and reflection skills." },
  { kind: "event", t: theme("digital"), blurb: "Take part in live digital workshops and guest talks." },
  { kind: "course", t: theme("internationalisation"), blurb: "Broaden your global perspective with languages and culture." },
  { kind: "event", t: theme("sustainability"), blurb: "Join live sessions on sustainability and green skills." },
].map((item) => {
  const isCourse = item.kind === "course";
  return {
    ...item,
    id: `${item.kind}-${item.t.id}`,
    title: `${item.t.title} ${isCourse ? "Courses" : "Events"}`,
    activityType: isCourse ? "Self-study & courses" : "Workshops & talks",
    actionLabel: isCourse ? "Browse courses" : "See events",
    url: isCourse ? item.t.courseUrl : item.t.eventsUrl,
  };
});

const TABS = [
  { id: "all", label: "All" },
  { id: "course", label: "Courses" },
  { id: "event", label: "Events" },
];

export default function DiscoverySection({
  onNavigateExternal,
  activeTab: controlledTab,
  onTabChange,
}) {
  const [internalTab, setInternalTab] = useState("all");
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = onTabChange ?? setInternalTab;

  const visibleItems =
    activeTab === "all"
      ? DISCOVERY_ITEMS.slice(0, 4)
      : DISCOVERY_ITEMS.filter((item) => item.kind === activeTab).slice(0, 4);

  return (
    <section
      id="discovery"
      aria-labelledby="discovery-heading"
      className="py-10 lg:py-14 bg-[#F8FAFC] border-b border-[#E5E7EB]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <h2
              id="discovery-heading"
              className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1C1E] tracking-tight"
            >
              Find Something to Get Involved In
            </h2>
            <p className="text-lg text-slate-700">
              Browse courses and events by theme. Dates and points are shown on each activity page
              on RISE.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter courses and events"
            className="inline-flex items-center p-1.5 rounded-xl bg-white border border-[#E5E7EB] shadow-2xs self-start lg:self-auto"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    isSelected
                      ? "bg-[#0B1E36] text-white shadow-2xs"
                      : "text-slate-700 hover:text-[#0B1E36] hover:bg-slate-50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item) => {
            const isCourse = item.kind === "course";
            return (
              <article
                key={item.id}
                className="group bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#00A3E0] shadow-2xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: item.t.colorHex }}
                    aria-hidden="true"
                  />
                  <div className="p-6 space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                      {isCourse ? (
                        <BookOpen className="w-3 h-3 text-[#00A3E0]" aria-hidden="true" />
                      ) : (
                        <Users className="w-3 h-3 text-[#D97706]" aria-hidden="true" />
                      )}
                      {item.activityType}
                    </span>
                    <h3 className="flex items-center gap-2.5 font-heading font-bold text-lg text-[#1A1C1E]">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: item.t.colorHex }}
                        aria-hidden="true"
                      />
                      {item.title}
                    </h3>
                    <p className="text-base text-slate-700 leading-relaxed">{item.blurb}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <a
                    href={item.url}
                    onClick={() => onNavigateExternal(item.title, item.url)}
                    className={`w-full inline-flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                      isCourse
                        ? "bg-[#0B1E36] hover:bg-[#003B5C] text-white"
                        : "bg-[#00A3E0] hover:bg-[#0284C7] text-slate-950 hover:text-white"
                    }`}
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}