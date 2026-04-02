"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Years Experience", value: "8+" },
  { label: "Projects Delivered", value: "150+" },
  { label: "Global Clients", value: "45+" },
  { label: "Companies Founded", value: "02" },
];

const expertise = ["AI Strategy", "Business Automation", "Global Scaling", "Innovation", "Digital Transformation"];

export const About = () => {
  return (
    <section id="about" className="bg-white py-24 overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">
          {/* Photo Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-brand-navy/5 rounded-[40px] relative overflow-hidden group border-[12px] border-white shadow-2xl">
              <img 
                src="/assets/founder.png" 
                alt="Tishy Patel" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Fallback Overlay (Visible if image fails) */}
              <div className="absolute inset-0 hidden items-center justify-center p-12 text-center bg-bg-alt">
                <span className="text-brand-navy/20 font-heading text-lg max-w-xs leading-relaxed uppercase tracking-widest font-black">
                  Tishy Patel
                </span>
              </div>
            </div>

            {/* Float Stat - Overlapping */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 lg:-right-10 bg-white shadow-2xl p-8 rounded-3xl border border-brand-gold/10"
            >
              <h4 className="text-4xl font-heading font-bold text-brand-gold leading-none mb-1">99%</h4>
              <p className="text-[10px] uppercase tracking-widest text-brand-navy font-bold">Success Rate</p>
            </motion.div>
          </motion.div>

          {/* Bio Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-4 inline-block">The Visionary Behind</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 leading-tight gold-underline pb-4">
              Pioneering the Next Generation of AI-First Enterprises
            </h2>
            
            <p className="text-lg text-brand-navy/60 mb-8 leading-relaxed">
              Tishy Patel is a visionary technologist and entrepreneur based in Gandhinagar, Gujarat. 
              As the Founder & CEO of <span className="text-brand-navy font-bold">QUANTIFYRE LLP</span>, 
              he has dedicated his career to demystifying complex technologies and making them accessible to businesses worldwide. 
              With a focus on AI and digital ecosystems, he builds systems that don't just solve problems, but redefine possibilities.
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {expertise.map((item) => (
                <span key={item} className="px-5 py-2 bg-brand-gold/5 border border-brand-gold/10 text-brand-gold rounded-full text-sm font-semibold hover:bg-brand-gold/10 transition-colors cursor-default">
                  {item}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-heading font-bold text-brand-navy leading-none mb-2">{stat.value}</p>
                  <p className="text-xs uppercase tracking-widest text-brand-navy/40 font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
