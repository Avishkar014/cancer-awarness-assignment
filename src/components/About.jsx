import React from "react";
import { Heart, Users, BookOpen, Globe, Compass } from "lucide-react";

export default function About() {
  const sections = [
    {
      title: "Motivation",
      icon: <Heart className="w-10 h-10 text-sky-500 mb-3" />,
      subtitle: "A little hope, every day.",
      desc: "Small nudges, kind words, and tiny wins to keep spirits up through each step of the journey.",
      extras: "Try a simple mantra, one small goal for today, or a quick gratitude note.",
    },
    {
      title: "Community",
      icon: <Users className="w-10 h-10 text-sky-500 mb-3" />,
      subtitle: "You don’t have to do this alone.",
      desc: "Stories, support circles, and gentle check-ins that bring patients, caregivers, and allies together.",
      extras: "Host peer chats, highlight helpers, and celebrate progress as a team.",
    },
    {
      title: "Learn",
      icon: <BookOpen className="w-10 h-10 text-sky-500 mb-3" />,
      subtitle: "Clear answers when you need them.",
      desc: "Plain-language guides, FAQs, and short reads on care, nutrition, and navigating appointments.",
      extras: "Offer quick tips, printable checklists, and myth-vs-fact cards.",
    },
  ];

  const optionalAddons = [
    {
      title: "Awareness",
      icon: <Globe className="w-8 h-8 text-sky-400 mb-2" />,
      desc: "Know the signs, share trusted facts, and encourage early action.",
    },
    {
      title: "Support",
      icon: <Heart className="w-8 h-8 text-sky-400 mb-2" />,
      desc: "Emotional, practical, and financial help—because care works best together.",
    },
    {
      title: "Journey",
      icon: <Compass className="w-8 h-8 text-sky-400 mb-2" />,
      desc: "Track milestones, honor rest days, and celebrate courage along the way.",
    },
  ];

  return (
    <section
      id="about"
      className="w-full py-20 bg-gradient-to-b from-white via-sky-50 to-white text-slate-900 flex flex-col items-center px-6 md:px-12"
    >
      <div className="max-w-6xl flex flex-col items-center text-center mb-12">
        <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-sky-400 mb-4">
          Our Purpose
        </h2>
        <p className="text-slate-600 max-w-2xl leading-relaxed">
          We’re here with compassion and clarity—sharing hope, connection, and trustworthy information
          with everyone touched by cancer.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-6xl">
        {sections.map((sec, index) => (
          <div
            key={index}
            className="bg-white border border-sky-100 p-8 rounded-2xl w-full md:w-1/3 text-center shadow-sm hover:shadow-md transition-transform hover:-translate-y-1 ring-1 ring-transparent hover:ring-sky-200"
          >
            {sec.icon}
            <h3 className="text-2xl font-bold mb-2 text-sky-600">{sec.title}</h3>
            <p className="text-slate-700 mb-3">{sec.subtitle}</p>
            <p className="text-slate-600 text-sm mb-2">{sec.desc}</p>
            <p className="text-slate-500 text-xs">{sec.extras}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-6 max-w-4xl mt-16">
        {optionalAddons.map((addon, index) => (
          <div
            key={index}
            className="bg-white border border-sky-100 p-6 rounded-xl w-64 text-center shadow-sm hover:shadow-md transition-transform hover:-translate-y-1 ring-1 ring-transparent hover:ring-sky-200"
          >
            {addon.icon}
            <h4 className="text-lg font-semibold text-sky-600">{addon.title}</h4>
            <p className="text-slate-700 text-sm">{addon.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
