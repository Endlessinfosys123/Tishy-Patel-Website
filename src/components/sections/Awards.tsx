"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award as AwardIcon, Star, Check } from "lucide-react";

const awards = [
  {
    title: "Vibrant Gujarat - Official Award",
    issuer: "Government of Gujarat",
    year: "2024",
    description: "Honored for excellence in digital ecosystem development for local enterprises.",
    featured: true,
  },
  {
    title: "AI Startup of the Year",
    issuer: "Innovation Hub APAC",
    year: "2023",
    description: "Recognized for pioneering proprietary LLM infrastructures in India.",
    featured: false,
  },
  {
    title: "Gujarat Excellence Award",
    issuer: "Business Chamber",
    year: "2022",
    description: "Awarded for exceptional leadership in technology and rural empowerment.",
    featured: false,
  },
];

export const Awards = () => {
  return (
    <section id="awards" className="bg-white py-32 overflow-hidden bg-dot-grid">
      <div className="section-container">
        <div className="text-center mb-16 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Official Recognitions</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-brand-navy mb-4 tracking-tight">Awards & Accolades</h2>
            <p className="text-brand-navy/50 max-w-2xl mx-auto text-lg mb-12">
               Validation of our commitment to excellence, innovation, and social impact across the technology sector.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-4">
           {/* Featured Award */}
           {awards.filter(a => a.featured).map((award, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="lg:col-span-12 group"
             >
               <div className="bg-brand-navy text-white rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/10 blur-[100px] pointer-events-none" />
                 
                 <div className="relative z-10 w-24 h-24 md:w-32 md:h-32 bg-brand-gold p-4 rounded-3xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
                    <Trophy size={60} strokeWidth={1.5} className="text-brand-navy" />
                 </div>
                 
                 <div className="relative z-10 flex-grow text-center md:text-left">
                    <div className="flex flex-wrap items-center gap-4 mb-4 justify-center md:justify-start">
                       <span className="bg-brand-gold/20 text-brand-gold border border-brand-gold/50 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Featured Honor</span>
                       <span className="text-brand-gold font-bold tracking-widest">{award.year}</span>
                    </div>
                    <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6 tracking-tight">{award.title}</h3>
                    <p className="text-xl text-white/70 max-w-2xl leading-relaxed mb-6 font-light italic">
                      "{award.description}"
                    </p>
                    <div className="flex items-center gap-3 text-brand-gold justify-center md:justify-start">
                      <Check className="w-5 h-5" />
                      <span className="font-bold text-sm tracking-widest uppercase">Verified Recognition</span>
                    </div>
                 </div>
               </div>
             </motion.div>
           ))}

           {/* Mobile Carousel / Horizontal List for Others */}
           <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
              {awards.filter(a => !a.featured).map((award, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="premium-card group hover:border-brand-gold/40 h-full flex items-start gap-8 min-h-[160px] bg-white border border-gray-100 p-10 rounded-[35px]"
                >
                  <div className="w-16 h-16 bg-brand-navy/5 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-brand-navy/10 flex-shrink-0">
                    <AwardIcon size={30} className="text-brand-gold" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-brand-gold font-bold text-xs">{award.year}</span>
                      <span className="w-4 h-px bg-gray-200" />
                      <span className="text-[10px] uppercase font-bold text-brand-navy/40 tracking-widest">{award.issuer}</span>
                    </div>
                    <h4 className="text-xl font-heading font-bold text-brand-navy mb-4">{award.title}</h4>
                    <p className="text-brand-navy/60 text-sm leading-relaxed">{award.description}</p>
                  </div>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};
