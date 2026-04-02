"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Rocket, Lightbulb, Compass } from "lucide-react";

export const VisionMission = () => {
  return (
    <section id="vision" className="bg-[#FBFCFF] py-32 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-brand-gold/5 blur-[150px] mix-blend-multiply opacity-50 pointer-events-none" />
      
      <div className="section-container">
        <div className="text-center mb-16 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs mb-4">Core Principles</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-brand-navy mb-4 tracking-tight">Our Guiding Light</h2>
            <p className="text-brand-navy/50 max-w-2xl mx-auto text-lg">
              Defined by innovation, driven by results, and dedicated to building a future that arrives faster through intelligent systems.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4 relative z-10">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="group relative"
          >
            <div className="absolute -inset-[1px] bg-gradient-to-r from-brand-gold/30 to-brand-gold/10 rounded-[32px] opacity-100 transition-all duration-500 group-hover:from-brand-gold group-hover:to-brand-gold/50" />
            <div className="premium-card relative h-full bg-white rounded-[31px] p-12 transition-transform duration-500 group-hover:-translate-y-2 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-brand-navy/5 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-navy/10 transition-colors">
                <Target size={40} className="text-brand-gold" />
              </div>
              <h3 className="text-4xl font-heading font-bold text-brand-navy mb-6">Our Vision</h3>
              <p className="text-lg text-brand-navy/60 leading-relaxed mb-8">
                "To build AI-first companies that solve real-world problems at scale, fostering a global ecosystem where innovation meets execution with absolute precision."
              </p>
              <div className="mt-auto pt-6 border-t border-gray-100 w-full">
                <span className="text-brand-gold font-bold text-[10px] uppercase tracking-widest group-hover:tracking-[0.2em] transition-all duration-500">The Ultimate Goal</span>
              </div>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="group relative"
          >
            <div className="absolute -inset-[1px] bg-gradient-to-r from-brand-gold/30 to-brand-gold/10 rounded-[32px] opacity-100 transition-all duration-500 group-hover:from-brand-gold group-hover:to-brand-gold/50" />
            <div className="premium-card relative h-full bg-white rounded-[31px] p-12 transition-transform duration-500 group-hover:-translate-y-2 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-brand-navy/5 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-navy/10 transition-colors">
                <Rocket size={40} className="text-brand-gold" />
              </div>
              <h3 className="text-4xl font-heading font-bold text-brand-navy mb-6">Our Mission</h3>
              <p className="text-lg text-brand-navy/60 leading-relaxed mb-8">
                "To empower businesses globally with cutting-edge digital solutions, automating complex workflows, and accelerating growth via state-of-the-art AI infrastructure."
              </p>
              <div className="mt-auto pt-6 border-t border-gray-100 w-full">
                <span className="text-brand-gold font-bold text-[10px] uppercase tracking-widest group-hover:tracking-[0.2em] transition-all duration-500">The Daily Commitment</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
