import React from "react";
import {
  ArrowUpRight,
  Users,
} from "lucide-react";
import { RISE_LINKS } from "@/data/riseData";

export default function PlatformHubSection({ onNavigateExternal }) {
  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5">
        {/* Connect & Support Banner */}
        <div className="rounded-2xl bg-[#003B5C] text-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00B4FF]">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Need Guidance or Have a Question?</span>
            </div>
            <h2 id="platform-heading" className="font-heading font-bold text-3xl sm:text-4xl tracking-tight">
              Connect with the RISE Team at Manchester Met
            </h2>
            <p className="text-sky-100 text-base">
              Whether you need help claiming independent points, choosing activities for your badge
              tier, or understanding Co-Curricular Credit, the RISE team is here to support you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RISE_LINKS.connect}
              onClick={() => onNavigateExternal("Connect with Rise", RISE_LINKS.connect)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00A3E0] hover:bg-[#00B4FF] text-slate-950 font-bold text-sm transition-colors"
            >
              <span>Connect with RISE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={RISE_LINKS.aboutRise}
              onClick={() => onNavigateExternal("About Rise", RISE_LINKS.aboutRise)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
            >
              <span>Read About RISE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}