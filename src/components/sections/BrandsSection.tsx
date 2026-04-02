"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiLayers, FiGlobe } from "react-icons/fi";

const brands = [
  {
    name: "QUANTIFYRE LLP",
    id: "ACG-0636",
    tagline: "The Future, Faster.",
    description: "A cutting-edge AI and Tech solutions firm specializing in growth acceleration and digital transformation.",
    icon: FiLayers,
    color: "primary",
    url: "https://quantifyre.vercel.app",
    accent: "#FF6B35",
  },
  {
    name: "ENDLESSINFOSYS",
    id: "BY QUANTIFYRE LLP",
    tagline: "Limitless Solutions.",
    description: "A premier software development house focused on scalable mobile and web ecosystems for global clients.",
    icon: FiGlobe,
    color: "secondary",
    url: "https://endlessinfosys.com",
    accent: "#7C3AED",
  },
];

export const BrandsSection = () => {
  return (
    <section className="py-24 bg-bg-alt relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
           <h2 className="text-4xl md:text-6xl font-black italic tracking-tight">
              Powering The <br />
              <span className="gradient-text">Next Generation</span>
           </h2>
           <p className="text-lg text-text-secondary">
              Leading the charge through strategic corporate ventures 
              focused on innovation and engineering excellence.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {brands.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group"
            >
              <div className="premium-card h-full flex flex-col justify-between hover:border-primary transition-all duration-500 overflow-hidden relative">
                <div 
                   className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full blur-[40px] -z-0"
                   style={{ backgroundColor: brand.accent }}
                />
                
                <div className="space-y-6 relative z-10">
                   <div className="flex justify-between items-start">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl text-white shadow-xl`} style={{ backgroundColor: brand.accent }}>
                         <brand.icon />
                      </div>
                      <div className="text-right">
                         <div className="text-[10px] uppercase font-black tracking-widest text-text-secondary mb-1">Company Registered</div>
                         <div className="text-xs font-bold text-text-primary">{brand.id}</div>
                      </div>
                   </div>

                   <div className="space-y-3">
                      <h3 className="text-3xl font-black tracking-tight">{brand.name}</h3>
                      <div className={`text-sm font-bold uppercase tracking-widest`} style={{ color: brand.accent }}>
                         {brand.tagline}
                      </div>
                      <p className="text-text-secondary leading-relaxed max-w-md">
                         {brand.description}
                      </p>
                   </div>
                </div>

                <div className="pt-8 flex items-center justify-between relative z-10">
                   <div className="flex items-center gap-2 text-text-secondary text-sm font-semibold">
                      <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: brand.accent }} />
                      Gujarat, India
                   </div>
                   <a 
                      href={brand.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-bold group-hover:underline"
                      style={{ color: brand.accent }}
                   >
                      Visit Platform
                      <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background SVG Wave */}
      <div className="absolute top-0 left-0 w-full h-24 text-white -scale-y-100">
         <svg viewBox="0 0 1440 320" fill="currentColor">
            <path d="M0,160L60,181.3C120,203,240,245,360,240C480,235,600,181,720,165.3C840,149,960,171,1080,186.7C1200,203,1320,213,1380,218.7L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
         </svg>
      </div>
    </section>
  );
};
