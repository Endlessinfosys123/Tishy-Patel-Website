"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const achievements = [
  {
    title: "QUANTIFYRE LLP Founding",
    year: "2024",
    description: "Successfully incorporated QUANTIFYRE LLP to lead the charge in AI-driven digital transformation.",
    category: "Corporate",
    color: "#FF6B35",
  },
  {
    title: "ENDLESSINFOSYS Expansion",
    year: "2023",
    description: "Expanded global reach across US and EU markets, delivering scalable enterprise web solutions.",
    category: "Growth",
    color: "#7C3AED",
  },
  {
    title: "Tech Innovation Award",
    year: "2022",
    description: "Recognized for pioneering local tech ecosystems and fostering digital literacy in Gujarat.",
    category: "Award",
    color: "#10B981",
  },
];

export const FeaturedAchievements = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
                 <FiStar />
                 <span>Milestones</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black italic tracking-tight">
                 Featured <span className="gradient-text">Success Stories</span>
              </h2>
           </div>
           
           <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-text-secondary hover:bg-primary hover:text-white transition-all">
                 <FiChevronLeft size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-text-secondary hover:bg-primary hover:text-white transition-all">
                 <FiChevronRight size={20} />
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {achievements.map((item, idx) => (
              <motion.div
                 key={item.title}
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="premium-card group"
              >
                 <div className="space-y-6">
                    <div className="flex justify-between items-center">
                       <span className="px-3 py-1 rounded-full bg-bg-alt text-[10px] font-black uppercase tracking-widest text-text-secondary border border-gray-100">
                          {item.category}
                       </span>
                       <span className="text-2xl font-black text-primary/20">{item.year}</span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-text-primary group-hover:text-primary transition-colors">
                       {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                       {item.description}
                    </p>
                    <div className="w-12 h-1 rounded-full" style={{ backgroundColor: item.color }} />
                 </div>
              </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};
