"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FiFlag, FiTrendingUp, FiTarget, FiBox, FiCheckCircle, FiClock, 
  FiMap, FiActivity, FiGlobe, FiZap, FiAward
} from "react-icons/fi";

const shortTerm = [
  { title: "AI Product Launch", progress: 75, target: "Q3 2024", description: "Releasing our proprietary AI growth engine for QUANTIFYRE clients.", color: "#FF6B35" },
  { title: "Team Expansion", progress: 60, target: "Q4 2024", description: "Hiring top-tier engineering talent in Gujarat and remote locations.", color: "#7C3AED" },
  { title: "Revenue Milestone", progress: 85, target: "Q2 2024", description: "Hitting our targeted annual recurring revenue for the current fiscal year.", color: "#10B981" },
];

const roadmap = [
  { year: "2024", title: "Scale & Automate", description: "Focusing on internal process automation and AI productization.", icon: FiZap, color: "#FF6B35" },
  { year: "2025", title: "Global Agency Network", description: "Establishing physical partner offices in Dubai and London.", icon: FiGlobe, color: "#7C3AED" },
  { year: "2026", title: "SaaS Ecosystem", description: "Transitioning 50% of the company revenue model to recurring SaaS platforms.", icon: FiBox, color: "#10B981" },
  { year: "2027+", title: "Venture Studio", description: "Launching a startup incubator for AI-focused Indian founders.", icon: FiTarget, color: "#3B82F6" },
];

const longTerm = [
  { title: "Impact 1M Business Owners", description: "Empowering small and medium enterprises with enterprise-grade tech through affordable AI solutions.", icon: FiActivity, color: "#FF6B35" },
  { title: "India's Tech Benchmark", description: "Establishing QUANTIFYRE as the undisputed leader in Gujarat's burgeoning tech corridor.", icon: FiAward, color: "#7C3AED" },
];

export default function GoalsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container space-y-32">
        
        {/* Hero Section */}
        <motion.div 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center space-y-6 max-w-4xl mx-auto"
        >
           <div className="flex items-center justify-center gap-3 text-secondary font-black uppercase tracking-[0.3em] text-sm">
              <FiMap />
              <span>The Roadmap</span>
           </div>
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-none">
              Strategic <span className="gradient-text">Objectives</span>
           </h1>
           <p className="text-xl text-text-secondary">
              A transparent look into the milestones we are chasing and the 
              impact we intend to deliver over the next decade.
           </p>
        </motion.div>

        {/* Short-Term Goals (Progress Indicators) */}
        <section className="space-y-12">
           <div className="flex justify-between items-end gap-8 border-b-2 border-gray-50 pb-8">
              <div className="space-y-2">
                 <h2 className="text-3xl font-black italic">Short-Term (0-1 Year)</h2>
                 <p className="text-text-secondary text-sm">Focus: Execution & Foundations</p>
              </div>
              <div className="hidden md:flex gap-4">
                 <div className="flex items-center gap-2 text-xs font-bold text-text-secondary uppercase">
                    <div className="w-3 h-3 rounded-full bg-primary" /> Active
                 </div>
                 <div className="flex items-center gap-2 text-xs font-bold text-text-secondary uppercase">
                    <div className="w-3 h-3 rounded-full bg-accent-emerald" /> Completed
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {shortTerm.map((goal, idx) => (
                 <motion.div
                    key={goal.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-6"
                 >
                    <div className="flex justify-between items-start">
                       <h3 className="text-xl font-bold">{goal.title}</h3>
                       <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">{goal.target}</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{goal.description}</p>
                    <div className="space-y-3">
                       <div className="flex justify-between text-xs font-black uppercase">
                          <span className="text-text-secondary">Progress</span>
                          <span style={{ color: goal.color }}>{goal.progress}%</span>
                       </div>
                       <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden">
                          <motion.div
                             initial={{ width: 0 }}
                             whileInView={{ width: `${goal.progress}%` }}
                             viewport={{ once: true }}
                             transition={{ duration: 1.5, ease: "easeOut" }}
                             className="h-full rounded-full"
                             style={{ backgroundColor: goal.color }}
                          />
                       </div>
                    </div>
                 </motion.div>
              ))}
           </div>
        </section>

        {/* Roadmap (Horizontal Timeline) */}
        <section className="space-y-16">
           <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter">Growth <span className="gradient-text">Timeline</span></h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                 Our mid-term evolution strategy for QUANTIFYRE and ENDLESSINFOSYS.
              </p>
           </div>
           
           <div className="relative pt-12 pb-24 px-4 overflow-x-auto no-scrollbar">
              <div className="absolute top-[84px] left-0 right-0 h-1 bg-gray-50" />
              <div className="flex gap-12 md:justify-around min-w-[1000px]">
                 {roadmap.map((milestone, idx) => (
                    <motion.div
                       key={milestone.title}
                       initial={{ opacity: 0, scale: 0.8 }}
                       whileInView={{ opacity: 1, scale: 1 }}
                       viewport={{ once: true }}
                       transition={{ delay: idx * 0.1 }}
                       className="relative w-64 text-center space-y-6"
                    >
                       <div className="text-3xl font-black text-primary/10 tracking-widest italic">{milestone.year}</div>
                       <div className="w-10 h-10 rounded-full bg-white border-4 mx-auto relative z-10" style={{ borderColor: milestone.color }}>
                          <div className="w-2 h-2 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ backgroundColor: milestone.color }} />
                       </div>
                       <div className="space-y-2">
                          <h4 className="text-xl font-bold italic">{milestone.title}</h4>
                          <p className="text-sm text-text-secondary">{milestone.description}</p>
                       </div>
                    </motion.div>
                 ))}
              </div>
           </div>
        </section>

        {/* Long-Term Vision (Impact Cards) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           {longTerm.map((vision, idx) => (
              <motion.div
                 key={vision.title}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.2 }}
                 className="relative group overflow-hidden rounded-[40px] p-12 bg-bg-card border border-gray-100 flex flex-col justify-between aspect-[16/9] lg:aspect-auto h-full"
              >
                 <div className="space-y-6 relative z-10">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl text-white shadow-xl" style={{ backgroundColor: vision.color }}>
                       <vision.icon />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black italic leading-tight max-w-sm">{vision.title}</h3>
                    <p className="text-lg text-text-secondary leading-relaxed max-w-lg">{vision.description}</p>
                 </div>
                 
                 <div className="pt-8 relative z-10 flex items-center gap-4 text-sm font-black uppercase tracking-widest text-text-secondary">
                    <div className="w-12 h-0.5" style={{ backgroundColor: vision.color }} />
                    Vision 2034
                 </div>

                 {/* Decorative Accent */}
                 <div className="absolute top-[-20%] right-[-10%] w-64 h-64 opacity-5 rotate-12 transition-transform group-hover:rotate-0" style={{ color: vision.color }}>
                    <vision.icon className="w-full h-full" />
                 </div>
              </motion.div>
           ))}
        </section>

        {/* OKR-style CTA */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="bg-primary p-12 md:p-20 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative"
        >
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
           <div className="space-y-4 relative z-10">
              <h2 className="text-4xl font-black italic tracking-tight">Focusing on <span className="text-white/70">Key Results</span>.</h2>
              <p className="text-lg text-white/90 max-w-xl">
                 We transparency share our roadmap to inspire accountability and partner with 
                 those who want walk the path together.
              </p>
           </div>
           <button className="btn-pill bg-white text-primary py-5 px-14 text-xl font-black italic shadow-2xl relative z-10">
              Join The Journey
           </button>
        </motion.div>

      </div>
    </div>
  );
}
