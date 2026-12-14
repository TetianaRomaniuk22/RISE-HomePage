import React from "react";
import { TrendingUp, Clock, Lightbulb, Users } from "lucide-react";

const BENEFITS = [
  {
    title: "Boost your profile",
    description:
      "Deepen your knowledge or complement your studies. Everything is recognised, so you can share it with future employers.",
    Icon: TrendingUp,
    accentHex: "#00A3E0",
  },
  {
    title: "Learn at your own pace",
    description:
      "With a full schedule? Work when it suits you. There is no cut-off date between academic years.",
    Icon: Clock,
    accentHex: "#7C3AED",
  },
  {
    title: "Try something new",
    description:
      "Explore areas outside your degree in a fail-safe space and broaden your horizons.",
    Icon: Lightbulb,
    accentHex: "#D97706",
  },
  {
    title: "Meet people, build confidence",
    description:
      "Connect with students from across campus and get involved in the wider community.",
    Icon: Users,
    accentHex: "#0D9488",
  },
];

export default function BenefitsGrid() {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {BENEFITS.map(({ title, description, Icon, accentHex }) => (
        <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4"
            style={{ backgroundColor: accentHex }}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-heading font-bold text-lg text-[#1A1C1E] mb-2">{title}</h3>
          <p className="text-base text-slate-700 leading-relaxed">{description}</p>
        </li>
      ))}
    </ul>
  );
}