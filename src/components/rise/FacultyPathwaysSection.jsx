import React from "react";
import { GraduationCap, Calendar, ArrowUpRight } from "lucide-react";
import { FACULTIES } from "@/data/riseData";

export default function FacultyPathwaysSection({ onNavigateExternal }) {
  return (
    <section
      id="faculties"
      aria-labelledby="faculties-heading"
      className="pt-10 lg:pt-12 pb-20 lg:pb-28 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#003B5C]">
              <span className="w-8 h-1 bg-[#00A3E0] rounded-full" aria-hidden="true" />
              <span>Tailored to Your Degree</span>
            </div>
            <h2
              id="faculties-heading"
              className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1C1E] tracking-tight"
            >
              Find Your Faculty Pathway
            </h2>
            <p className="text-lg text-slate-700">
              In addition to university-wide themes, each Manchester Met faculty curates specialist
              events, workshops, and training resources directly relevant to your studies.
            </p>
          </div>
        </div>

        {/* 4 Faculty Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FACULTIES.map((faculty) => (
            <article
              key={faculty.id}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#00A3E0] p-6 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <h3 className="flex items-center gap-2.5 font-heading font-bold text-2xl text-[#1A1C1E]">
                  <GraduationCap className="w-6 h-6 text-[#00A3E0] shrink-0" aria-hidden="true" />
                  {faculty.name}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">{faculty.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={faculty.tagUrl}
                  onClick={() => onNavigateExternal(`${faculty.name} Hub`, faculty.tagUrl)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#003B5C] hover:bg-[#002840] text-white text-sm font-bold transition-colors"
                >
                  <span>Explore {faculty.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={faculty.eventsUrl}
                  onClick={() => onNavigateExternal(`${faculty.name} Events`, faculty.eventsUrl)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#003B5C] text-xs font-bold text-[#1A1C1E] transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#00A3E0]" aria-hidden="true" />
                  <span>Faculty Events</span>
                </a>

                <a
                  href={faculty.trainingUrl}
                  onClick={() =>
                    onNavigateExternal(`${faculty.name} Training`, faculty.trainingUrl)
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#003B5C] text-xs font-bold text-[#1A1C1E] transition-colors"
                >
                  <span>Training & Support</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}