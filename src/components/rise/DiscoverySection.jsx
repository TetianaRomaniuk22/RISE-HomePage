import React, { useState } from "react";
import {
  Clock,
  Calendar,
  MapPin,
  ArrowUpRight,
  BookOpen,
  Users,
} from "lucide-react";
import { RISE_LINKS } from "@/data/riseData";

const DISCOVERY_ITEMS = [
  {
    id: "course-python",
    kind: "course",
    theme: "Digital",
    themeColor: "#7C3AED",
    themeBadgeClass: "bg-[#F3E8FF] text-[#6D28D9]",
    activityType: "Self-Paced Course",
    title: "Python Fundamentals: Beginner to Certified",
    duration: "4 hours · Self-paced",
    points: "+50 RISE Pts",
    actionLabel: "Enroll",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=15",
  },
  {
    id: "event-leadership",
    kind: "event",
    theme: "Enterprise",
    themeColor: "#D97706",
    themeBadgeClass: "bg-[#FEF3C7] text-[#B45309]",
    activityType: "Live Workshop",
    title: "Leadership & Inclusive Workspaces Workshop",
    dateTime: "12 Nov, 14:00 GMT",
    location: "Student Union",
    points: "+30 RISE Pts",
    actionLabel: "Book Place",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=24",
  },
  {
    id: "course-carbon",
    kind: "course",
    theme: "Sustainability",
    themeColor: "#166534",
    themeBadgeClass: "bg-[#DCFCE7] text-[#166534]",
    activityType: "Self-Paced Course",
    title: "Carbon Literacy & Climate Action Certification",
    duration: "6 hours · Self-paced",
    points: "+75 RISE Pts",
    actionLabel: "Enroll",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=19",
  },
  {
    id: "event-ai-sprint",
    kind: "event",
    theme: "Digital",
    themeColor: "#7C3AED",
    themeBadgeClass: "bg-[#F3E8FF] text-[#6D28D9]",
    activityType: "Live Workshop",
    title: "Applied AI & Digital Portfolio Sprint",
    dateTime: "18 Nov, 11:00 GMT",
    location: "Online",
    points: "+40 RISE Pts",
    actionLabel: "Book Place",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=23",
  },
  {
    id: "course-wellbeing",
    kind: "course",
    theme: "Self Effectiveness",
    themeColor: "#0D9488",
    themeBadgeClass: "bg-[#CCFBF1] text-[#0F766E]",
    activityType: "Self-Paced Course",
    title: "Critical Reflection & Career Confidence Toolkit",
    duration: "3 hours · Self-paced",
    points: "+40 RISE Pts",
    actionLabel: "Enroll",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=18",
  },
  {
    id: "event-civic",
    kind: "event",
    theme: "Community",
    themeColor: "#0284C7",
    themeBadgeClass: "bg-[#E0F2FE] text-[#0369A1]",
    activityType: "Live Workshop",
    title: "Manchester Civic Impact & Volunteering Forum",
    dateTime: "24 Nov, 15:30 GMT",
    location: "Student Union",
    points: "+50 RISE Pts",
    actionLabel: "Book Place",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=22",
  },
  {
    id: "course-global",
    kind: "course",
    theme: "Internationalisation",
    themeColor: "#E11D48",
    themeBadgeClass: "bg-[#FFE4E6] text-[#BE123C]",
    activityType: "Self-Paced Course",
    title: "Intercultural Communication in Global Teams",
    duration: "3.5 hours · Self-paced",
    points: "+45 RISE Pts",
    actionLabel: "Enroll",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=17",
  },
  {
    id: "event-green-campus",
    kind: "event",
    theme: "Sustainability",
    themeColor: "#166534",
    themeBadgeClass: "bg-[#DCFCE7] text-[#166534]",
    activityType: "Live Workshop",
    title: "Circular Economy & Sustainable Design Lab",
    dateTime: "29 Nov, 13:00 GMT",
    location: "Online",
    points: "+35 RISE Pts",
    actionLabel: "Book Place",
    url: "https://rise.mmu.ac.uk/course/index.php?categoryid=27",
  },
];

const TABS = [
  { id: "all", label: "All" },
  { id: "course", label: "Popular Courses" },
  { id: "event", label: "Upcoming Events" },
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
        {/* Section Header + Filter Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1E36]">
              <span className="w-8 h-1 bg-[#00A3E0] rounded-full" aria-hidden="true" />
              <span>Upcoming Events & Popular Courses</span>
            </div>
            <h2
              id="discovery-heading"
              className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1C1E] tracking-tight"
            >
              Get Involved & Earn Points
            </h2>
            <p className="text-lg text-slate-700">
              Choose from self-paced certified courses or live interactive sessions.
            </p>
          </div>

          {/* Filter / Toggle Pills */}
          <div
            role="tablist"
            aria-label="Filter courses and upcoming events"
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

        {/* 4 Responsive Content Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item) => {
            const isCourse = item.kind === "course";
            return (
              <article
                key={item.id}
                className="group bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#00A3E0] shadow-2xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Top Theme Accent Line */}
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: item.themeColor }}
                    aria-hidden="true"
                  />

                  <div className="p-6 space-y-4">
                    {/* 1. Category Tag + Activity Type */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${item.themeBadgeClass}`}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: item.themeColor }}
                          aria-hidden="true"
                        />
                        {item.theme}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                        {isCourse ? (
                          <BookOpen className="w-3 h-3 text-[#00A3E0]" aria-hidden="true" />
                        ) : (
                          <Users className="w-3 h-3 text-[#D97706]" aria-hidden="true" />
                        )}
                        {item.activityType}
                      </span>
                    </div>

                    {/* 2. Title */}
                    <h3 className="font-heading font-bold text-lg text-[#1A1C1E] group-hover:text-[#0B1E36] leading-snug min-h-[3.1rem]">
                      {item.title}
                    </h3>

                    {/* 3. Meta Info */}
                    <div className="pt-2 space-y-2 text-sm text-slate-600 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                          {isCourse ? (
                            <Clock className="w-4 h-4 text-[#00A3E0] shrink-0" aria-hidden="true" />
                          ) : (
                            <Calendar className="w-4 h-4 text-[#00A3E0] shrink-0" aria-hidden="true" />
                          )}
                          {isCourse ? item.duration : item.dateTime}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-[#0369A1] text-xs font-extrabold">
                          {item.points}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>Location: {isCourse ? "Online" : item.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Action Button */}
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