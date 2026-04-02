"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Globe, Cpu, Lightbulb } from "lucide-react";

const milestones = [
  {
    year: "2025",
    title: "Regional AI Dominance",
    description: "Solidifying QUANTIFYRE as the #1 AI-consultancy in Gujarat with 500+ active enterprise users.",
    icon: <Zap size={24} className="text-brand-gold" />,
  },
  {
    year: "2026",
    title: "The Singapore Hub",
    description: "Opening first international operations center to bridge Indian tech talent with APAC needs.",
    icon: <Globe size={24} className="text-brand-gold" />,
  },
  {
    year: "2027",
    title: "Proprietary Silicon Ventures",
    description: "Researching custom hardware accelerators for edge computing and localized AI processing.",
    icon: <Cpu size={24} className="text-brand-gold" />,
  },
  {
    year: "2030",
    title: "The Autonomous Enterprise",
    description: "Launching the world's first fully AI-governed business infrastructure for global startups.",
    icon: <Lightbulb size={24} className="text-brand-gold" />,
  },
];

export const FuturePlans = () => {
  return (
    <section id="future" className="bg-brand-navy py-32 overflow-hidden text-white relative">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-brand-navy/90 to-brand-navy opacity-50" />
      <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-brand-gold/10 blur-[150px] rounded-full" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">The 2030 Vision</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Future Roadmaps</h2>
            <p className="text-white/40 max-w-2xl mx-auto text-lg">
              We aren't just predicting the future; we are building it with every line of code and every strategic partnership.
            </p>
          </motion.div>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-[48px] left-0 right-0 h-[2px] bg-white/10 hidden lg:block" />
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute top-[48px] left-0 h-[2px] bg-brand-gold hidden lg:block"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {milestones.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative group text-center lg:text-left"
              >
                {/* Year Marker */}
                <div className="flex flex-col items-center lg:items-start">
                   <div className="w-10 h-10 bg-brand-gold text-brand-navy rounded-full flex items-center justify-center font-black text-sm mb-12 relative z-10 shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-transform group-hover:scale-110">
                      {idx + 1}
                   </div>
                   <div className="mb-0 lg:mb-12">
                      <span className="text-4xl lg:text-5xl font-heading font-black text-white group-hover:text-brand-gold transition-colors block mb-2">{item.year}</span>
                   </div>
                </div>

                <div className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-3xl hover:bg-white/10 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-gold/10 group-hover:-translate-y-2 h-full">
                  <div className="w-12 h-12 bg-brand-navy/80 rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white/5">
                     {item.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
