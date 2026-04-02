"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Database, Users, GraduationCap } from "lucide-react";

const categories = ["All", "Business", "Technology", "Community", "Education"];

const achievements = [
  {
    title: "150+ Digital Ecosystems Built",
    description: "Successfully transformed 150+ businesses into AI-ready digital ecosystems across 10+ industries.",
    category: "Business",
    date: "2018-2024",
    icon: <Briefcase className="text-brand-gold" />,
  },
  {
    title: "Proprietary AI Training Framework",
    description: "Developed a unique training methodology for domain-specific LLMs to ensure zero data leakage.",
    category: "Technology",
    date: "2023",
    icon: <Database className="text-brand-gold" />,
  },
  {
    title: "Social Empowerment Program",
    description: "Launched a state-wide initiative to distribute 5,000+ digital education kits to rural students.",
    category: "Community",
    date: "2022",
    icon: <Users className="text-brand-gold" />,
  },
  {
    title: "Keynote Speaker at Tech Summit",
    description: "Awarded 'Most Influential Speaker' for the session on 'The Future of Ethical AI' in Gandhinagar.",
    category: "Education",
    date: "2024",
    icon: <GraduationCap className="text-brand-gold" />,
  },
  {
    title: "LLP Expansion - ENDLESSINFOSYS",
    description: "Officially scaled operations globally with the launch of the specialist dev-division.",
    category: "Business",
    date: "2024",
    icon: <Briefcase className="text-brand-gold" />,
  },
];

export const Achievements = () => {
  const [filter, setFilter] = useState("All");

  const filteredItems = achievements.filter(
    (item) => filter === "All" || item.category === filter
  );

  return (
    <section id="achievements" className="bg-[#FAFBFF] py-32 overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div>
             <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-4 inline-block">The Track Record</span>
             <h2 className="text-4xl md:text-5xl font-heading font-bold">Key Achievements</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  filter === cat
                    ? "bg-brand-navy text-white shadow-xl translate-y-[-2px]"
                    : "bg-white text-brand-navy/60 border border-gray-200 hover:border-brand-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
           layout
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="premium-card group hover:shadow-2xl hover:border-brand-gold/30 flex flex-col h-full bg-white rounded-3xl"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-brand-navy/5 rounded-2xl flex items-center justify-center p-3 transition-colors group-hover:bg-brand-navy/10">
                    {item.icon}
                  </div>
                  <span className="text-[10px] uppercase font-bold text-brand-navy/30 tracking-widest">{item.date}</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-4 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                <p className="text-brand-navy/60 text-sm leading-relaxed flex-grow">
                  {item.description}
                </p>
                <div className="mt-8 pt-6 border-t border-gray-50">
                   <span className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
