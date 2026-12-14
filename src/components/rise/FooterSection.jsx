import React from "react";
import { ArrowUpRight, ArrowUp, Mail, Instagram, Linkedin } from "lucide-react";
import { RISE_LINKS } from "@/data/riseData";
import { EStripeBar } from "./RiseWordmark";

const QUICK_LINKS = [
  { label: "Acceptable Usage Policy", url: RISE_LINKS.home },
  { label: "Accessibility Statement", url: RISE_LINKS.home },
  { label: "Privacy Policy", url: RISE_LINKS.home },
];

const SUPPORT_LINKS = [
  { label: "Training & Support", url: RISE_LINKS.trainingAndSupport },
  { label: "Development Resources", url: RISE_LINKS.developmentResources },
];

const CONTACT_LINKS = [
  { label: "Email", url: RISE_LINKS.connect, icon: Mail },
  { label: "Instagram", url: RISE_LINKS.connect, icon: Instagram },
  { label: "LinkedIn", url: RISE_LINKS.linkedIn, icon: Linkedin },
];

export default function FooterSection({ onNavigateExternal }) {
  return (
    <footer className="bg-[#1A1C1E] text-slate-200">
      <EStripeBar />
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-12 space-y-10">
        <h2 className="font-heading font-bold text-3xl text-white">RISE | Manchester Met</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-xl text-white">Quick Links</h3>
            <ul className="space-y-1.5 text-lg">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.url}
                    onClick={() => onNavigateExternal(l.label, l.url)}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading font-bold text-xl text-white">Help & Support</h3>
            <ul className="space-y-1.5 text-lg">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.url}
                    onClick={() => onNavigateExternal(l.label, l.url)}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading font-bold text-xl text-white">Contact Us</h3>
            <ul className="space-y-4 text-lg">
              {CONTACT_LINKS.map((l) => {
                const Icon = l.icon;
                return (
                  <li key={l.label}>
                    <a
                      href={l.url}
                      onClick={() => onNavigateExternal(l.label, l.url)}
                      className="inline-flex items-center gap-3 hover:text-white transition-colors"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                      <span>{l.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <a
          href={RISE_LINKS.login}
          onClick={() => onNavigateExternal("Moodle Log In", RISE_LINKS.login)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00A3E0] text-slate-950 font-bold text-base hover:bg-[#00B4FF] transition-colors"
        >
          <span>Log In to RISE</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>

        <div className="pt-6 border-t border-slate-700 flex items-center justify-between gap-4 text-sm text-slate-300">
          <p>© Manchester Metropolitan University</p>
          <a href="#top" className="inline-flex items-center gap-1.5 text-white hover:underline">
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}