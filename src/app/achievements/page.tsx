"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FiAward, FiStar, FiChevronRight, FiBriefcase, FiTrendingUp, 
  FiGlobe, FiLayout, FiSmartphone 
} from "react-icons/fi";

const milestones = [
  { year: "2024", title: "QUANTIFYRE LLP Incorporation", description: "Successfully established the corporate entity under the LLP Act to lead digital transformation initiatives in Gandhinagar.", category: "Corporate", color: "#FF6B35" },
  { year: "2023", title: "ENDLESSINFOSYS Brand Launch", description: "Created the software-specialized arm of QUANTIFYRE to cater to global enterprises across US and EU.", category: "Brand", color: "#7C3AED" },
  { year: "2022", title: "Tech Community Leader", description: "Initiated multiple workshops and training sessions for undergraduate developers in Gujarat.", category: "Impact", color: "#10B981" },
  { year: "2021", title: "First 100+ Customers", description: "Achieved a significant milestone in customer acquisition across both web and app development services.", category: "Growth", color: "#3B82F6" },
];

const awards = [
  { title: "Rising Tech Entrepreneur", organization: "Regional Startup Council", year: "2023", icon: FiAward, color: "#F59E0B" },
  { title: "Innovative Digital Strategy", organization: "Web Excellence Guild", year: "2022", icon: FiStar, color: "#7C3AED" },
  { title: "Young Business Leader", organization: "Chamber of Commerce", year: "2021", icon: FiTrendingUp, color: "#10B981" },
];

const recognitions = [
  { title: "Digital Gujarat Summit", info: "Key contributor to discussions on AI integration in local governance.", date: "Feb 2024" },
  { title: "Entrepreneur Today Feature", info: "Mentioned as an emerging leader in Gandhinagar's tech landscape.", date: "Nov 2023" },
];

export default function AchievementsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container space-y-32">
        
        {/* Hero Section */}
        <motion.section 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center space-y-8 max-w-4xl mx-auto"
        >
           <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-2 rounded-full font-black uppercase tracking-[0.2em] text-xs">
              <FiAward />
              <span>The Wall of Fame</span>
           </div>
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-none">
              Milestones & <span className="gradient-text">Awards</span>
           </h1>
           <p className="text-xl text-text-secondary">
              A comprehensive chronicle of professional achievements, corporate 
              recognitions, and the defining moments of my journey.
           </p>
        </motion.section>

        {/* Professional Milestones (Horizontal Cards) */}
        <section className="space-y-12">
           <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tight">Defining <span className="text-primary">Moments</span></h2>
              <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {milestones.map((item, idx) => (
                 <motion.div
                    key={item.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col md:flex-row gap-8 p-10 bg-white rounded-[40px] border border-gray-100 shadow-sm transition-all hover:shadow-2xl hover:border-primary/20 group h-full"
                 >
                    <div className="md:w-1/3 flex flex-col justify-between items-start">
                       <span className="text-6xl font-black italic opacity-10 group-hover:opacity-100 transition-opacity" style={{ color: item.color }}>{item.year}</span>
                       <span className="px-4 py-1.5 rounded-full bg-bg-alt text-[10px] font-black uppercase border border-gray-200 tracking-[0.2em]">{item.category}</span>
                    </div>
                    <div className="md:w-2/3 space-y-4">
                       <h3 className="text-2xl font-black italic leading-tight">{item.title}</h3>
                       <p className="text-text-secondary leading-relaxed">{item.description}</p>
                       <div className="pt-4 flex items-center gap-2 font-bold text-sm" style={{ color: item.color }}>
                          Details <FiChevronRight />
                       </div>
                    </div>
                 </motion.div>
              ))}
           </div>
        </section>

        {/* Awards Grid (Trophy Style) */}
        <section className="bg-bg-alt rounded-[60px] p-12 md:p-24 space-y-16 overflow-hidden relative">
           <div className="absolute top-[-5%] left-[-5%] w-64 h-64 bg-primary/10 blur-[80px] rounded-full" />
           <div className="absolute bottom-[-5%] right-[-5%] w-64 h-64 bg-secondary/10 blur-[80px] rounded-full" />

           <div className="text-center space-y-4 relative z-10">
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tight">Prestigious <span className="gradient-text">Awards</span></h2>
              <p className="text-text-secondary text-lg">Honoring the dedication to technology and business leadership.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {awards.map((award, idx) => (
                 <motion.div
                    key={award.title}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/80 backdrop-blur-md p-10 rounded-[40px] border border-white text-center space-y-8"
                 >
                    <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-4xl text-white shadow-2xl" style={{ backgroundColor: award.color }}>
                       <award.icon />
                    </div>
                    <div className="space-y-2">
                       <span className="text-xs font-black uppercase tracking-widest text-text-secondary">{award.year}</span>
                       <h4 className="text-2xl font-black italic text-text-primary leading-tight">{award.title}</h4>
                       <p className="text-sm font-bold text-text-secondary">{award.organization}</p>
                    </div>
                 </motion.div>
              ))}
           </div>
        </section>

        {/* Press & Recognitions */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20">
           <div className="space-y-12">
              <div className="space-y-4">
                 <h2 className="text-4xl font-black italic tracking-tight">Press & <span className="text-secondary">Recognitions</span></h2>
                 <p className="text-text-secondary max-w-lg leading-relaxed">
                    Featuring in local and national media outlets that cover the evolution of Gandhinagar&apos;s tech scene.
                 </p>
              </div>
              <div className="space-y-6">
                 {recognitions.map((item, idx) => (
                    <div key={idx} className="flex gap-6 p-6 rounded-3xl bg-bg-card border-l-4 border-secondary hover:border-r-4 transition-all hover:bg-white">
                       <span className="text-sm font-black text-secondary whitespace-nowrap">{item.date}</span>
                       <div className="space-y-1">
                          <h4 className="font-bold text-text-primary">{item.title}</h4>
                          <p className="text-sm text-text-secondary leading-relaxed">{item.info}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="relative group">
              <div className="w-full h-full bg-primary rounded-[50px] p-12 text-white flex flex-col justify-end space-y-6 overflow-hidden">
                 <FiStar className="text-9xl text-white/10 absolute top-[-20px] right-[-20px] rotate-12 transition-transform group-hover:rotate-0" />
                 <h3 className="text-4xl font-black italic tracking-tight leading-none italic">
                    Always Aiming <br /> For The <span className="text-white/60 underline decoration-white/40 underline-offset-8">Summit</span>.
                 </h3>
                 <p className="text-lg text-white/80 leading-relaxed font-medium">
                    The awards are just markers; the real achievement is the transformation 
                    we deliver through our code and strategy.
                 </p>
                 <button className="btn-pill bg-white text-primary mt-4 w-fit px-12 py-4">View All Mentions</button>
              </div>
           </div>
        </section>

      </div>
    </div>
  );
}
