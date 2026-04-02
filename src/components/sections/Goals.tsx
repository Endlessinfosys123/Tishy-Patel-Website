"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, ChevronRight } from "lucide-react";

const goals = [
  {
    type: "Short-term",
    title: "AI Infrastructure Expansion",
    description: "Deployment of custom LLM solutions for local enterprises and optimizing digital ecosystems.",
    target: "2025",
    icon: "🚀",
  },
  {
    type: "Mid-term",
    title: "Global Operations Center",
    description: "Establishing a physical presence in key global tech hubs to serve international markets directly.",
    target: "2026-27",
    icon: "🌍",
  },
  {
    type: "Long-term",
    title: "The Hyper-Scale Dream",
    description: "Becoming a leading name in autonomous business systems and AI research on a global stage.",
    target: "2030",
    icon: "💎",
  },
];

export const Goals = () => {
  return (
    <section id="goals" className="bg-white py-32 overflow-hidden">
      <div className="section-container">
        <div className="mb-16">
          <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-4 inline-block">The Strategic Roadmap</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Built for the Long Run</h2>
          <p className="text-brand-navy/50 max-w-2xl text-lg">
            Our objectives are clear, our timelines are aggressive, and our focus is unwavering.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Timeline line on desktop */}
          <div className="absolute left-[30px] lg:left-[50%] top-0 bottom-0 w-[2px] bg-gray-100 hidden md:block" />

          <div className="space-y-12">
            {goals.map((goal, idx) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Label (Year) */}
                <div className="w-full md:w-1/2 flex justify-center md:px-12">
                  <div className="text-right w-full hidden md:block">
                     <span className="text-7xl font-heading font-black text-brand-navy/5 tracking-tighter select-none">
                       {goal.target}
                     </span>
                  </div>
                  <div className="md:hidden flex items-center gap-4 w-full">
                     <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center text-white font-bold">
                        {idx + 1}
                     </div>
                     <span className="text-2xl font-heading font-bold text-brand-gold">{goal.target}</span>
                  </div>
                </div>

                {/* Timeline Center Node */}
                <div className="absolute left-[30px] lg:left-[50%] -translate-x-1/2 w-4 h-4 bg-white border-4 border-brand-gold rounded-full z-10 hidden md:block" />

                {/* Content Card */}
                <div className="w-full md:w-1/2 md:px-12">
                  <div className="premium-card group hover:border-brand-gold/30 transition-all duration-700">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-3xl">{goal.icon}</span>
                      <span className="px-3 py-1 bg-brand-gold/10 text-brand-gold text-[10px] uppercase font-bold tracking-widest rounded-full">{goal.type}</span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-brand-navy mb-4">{goal.title}</h3>
                    <p className="text-brand-navy/60 leading-relaxed mb-6">
                      {goal.description}
                    </p>
                    <div className="flex items-center text-brand-gold text-sm font-bold gap-2 cursor-pointer group/link">
                       View Strategic Plan
                       <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
