"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FiZap, FiGlobe, FiCommand, FiActivity, FiArrowRight, 
  FiPlusCircle, FiChevronRight, FiCheckCircle 
} from "react-icons/fi";

const futureVentures = [
  { 
    title: "QUANTIFYRE IRIS", 
    tagline: "The Future of Computer Vision",
    description: "Our upcoming AI-powered visual recognition suite designed for retail and manufacturing automation.", 
    icon: FiZap, 
    color: "#FF6B35",
    target: "Launch Q2 2025"
  },
  { 
    title: "ENDLESS ACADEMY", 
    tagline: "Empowering The Next 1M Engineers",
    description: "An ed-tech subsidiary focused on providing high-quality, project-based engineering education in regional languages.", 
    icon: FiActivity, 
    color: "#7C3AED",
    target: "Launch Q1 2026"
  },
  { 
    title: "QUANTIFYRE VENTURES", 
    tagline: "Investing in Visionaries",
    description: "A startup incubator and angel investment fund for early-stage AI founders in India.", 
    icon: FiGlobe, 
    color: "#10B981",
    target: "Launch 2027"
  },
];

const roadmapItems = [
  { year: "2024", task: "AI Enterprise Scale Up", status: "In Progress" },
  { year: "2025", task: "Middle East Operations Launch", status: "Planning" },
  { year: "2026", task: "Public SaaS Ecosystem Release", status: "Concept" },
];

export default function FuturePlansPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container space-y-32">
        
        {/* Animated Hero */}
        <motion.section 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center space-y-8 max-w-4xl mx-auto mb-20"
        >
           <div className="inline-flex items-center gap-3 bg-secondary/10 text-secondary px-6 py-2 rounded-full font-black uppercase tracking-[0.2em] text-xs">
              <FiCommand />
              <span>The Next Chapter</span>
           </div>
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-none text-text-primary">
              The <span className="gradient-text">Expansion</span> Log
           </h1>
           <p className="text-xl text-text-secondary">
              Strategic foresight into upcoming ventures, technological research, 
              and the architectural growth of the Tishy Patel brand ecosystem.
           </p>
        </motion.section>

        {/* Vision Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {futureVentures.map((venture, idx) => (
              <motion.div
                 key={venture.title}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="premium-card group hover:border-primary/30 flex flex-col justify-between h-full"
              >
                 <div className="space-y-6">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl text-white shadow-xl shadow-black/5 transition-transform group-hover:rotate-12" style={{ backgroundColor: venture.color }}>
                       <venture.icon />
                    </div>
                    <div className="space-y-3">
                       <h3 className="text-2xl font-black italic tracking-tight">{venture.title}</h3>
                       <p className="text-[10px] font-black uppercase tracking-widest text-primary">{venture.tagline}</p>
                       <p className="text-text-secondary text-sm leading-relaxed">
                          {venture.description}
                       </p>
                    </div>
                 </div>
                 
                 <div className="pt-8 flex flex-col gap-4 border-t border-gray-50 mt-8">
                    <div className="flex justify-between items-center text-xs font-black uppercase text-text-secondary tracking-widest">
                       <span>Market Entry</span>
                       <span style={{ color: venture.color }}>{venture.target}</span>
                    </div>
                    <div className="w-full h-1 bg-gray-50 rounded-full overflow-hidden">
                       <div className="w-1/4 h-full bg-primary/20 rounded-full" />
                    </div>
                 </div>
              </motion.div>
           ))}
        </section>

        {/* Future Operations Roadmap */}
        <section className="bg-bg-alt rounded-[60px] p-12 md:p-24 relative overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2" />

           <div className="space-y-8 relative z-10">
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter">Strategic <br /><span className="gradient-text">Succession</span> Logic</h2>
              <p className="text-lg text-text-secondary leading-relaxed max-w-md">
                 We are meticulously planning our move from a regional powerhouse to a 
                 global technology authority. This is our architectural roadmap.
              </p>
              <div className="space-y-6 border-l-2 border-primary/20 pl-8 ml-4">
                 {roadmapItems.map((item, idx) => (
                    <div key={idx} className="relative group">
                       <div className="absolute left-[-41px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-primary flex items-center justify-center">
                          <div className="w-1 h-1 bg-primary rounded-full group-hover:scale-150 transition-transform" />
                       </div>
                       <div className="space-y-1">
                          <span className="text-xs font-black text-primary uppercase italic">{item.year}</span>
                          <h4 className="font-bold text-text-primary text-xl">{item.task}</h4>
                          <span className="text-[10px] uppercase font-black tracking-widest opacity-40">{item.status}</span>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="relative group z-10">
              <div className="bg-white rounded-[50px] p-12 shadow-2xl border border-gray-100 flex flex-col items-center text-center space-y-8">
                 <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5 animate-pulse">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-4xl text-primary font-black italic">!</div>
                 </div>
                 <h3 className="text-3xl font-black italic tracking-tight">Be Part of <br /> The Expansion</h3>
                 <p className="text-text-secondary font-medium italic">
                    We are open for strategic partnerships and early-stage 
                    investments in our upcoming ventures.
                 </p>
                 <div className="flex flex-col gap-4 w-full">
                    <button className="btn-pill btn-violet-gradient py-4 w-full">Request Successor Log</button>
                    <button className="btn-pill border-2 border-secondary text-secondary py-4 w-full">Schedule Interaction</button>
                 </div>
              </div>
           </div>
        </section>

        {/* Final CTA */}
        <motion.div 
           whileInView={{ opacity: 1, scale: 1 }}
           initial={{ opacity: 0, scale: 0.95 }}
           viewport={{ once: true }}
           className="text-center space-y-10"
        >
           <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter">Accelerating <br /><span className="gradient-text">The Convergence</span></h2>
           <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-text-secondary font-bold text-sm uppercase tracking-widest group cursor-pointer hover:text-primary transition-colors">
                 <FiPlusCircle /> Collaborative Research
              </div>
              <div className="flex items-center gap-2 text-text-secondary font-bold text-sm uppercase tracking-widest group cursor-pointer hover:text-primary transition-colors">
                 <FiCheckCircle /> Strategic Capital
              </div>
           </div>
           <button className="btn-pill btn-orange-gradient px-16 py-5 text-xl font-black italic shadow-2xl">
              Transmit Project Pitch
           </button>
        </motion.div>

      </div>
    </div>
  );
}
