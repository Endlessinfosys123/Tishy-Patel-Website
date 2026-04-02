"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

export const AboutSnapshot = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Decorative Image/Element */}
        <motion.div
           whileInView={{ opacity: 1, scale: 1 }}
           initial={{ opacity: 0, scale: 0.95 }}
           viewport={{ once: true }}
           className="relative"
        >
           <div className="w-full aspect-square rounded-[40px] bg-bg-alt border border-gray-100 relative overflow-hidden group">
              <img 
                 src="/assets/founder.png" 
                 alt="Tishy Patel" 
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 blur-[60px] rounded-full" />
              {/* Optional: Overlaying vision text if image is missing or as a subtle watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-12 mix-blend-overlay opacity-20">
                 <div className="text-center space-y-4">
                    <div className="text-6xl font-black text-white select-none italic">VISION</div>
                    <div className="text-6xl font-black text-white select-none translate-x-10 italic">IMPACT</div>
                 </div>
              </div>
           </div>
           
           {/* Floating Stat Card */}
           <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute bottom-[-30px] right-[-20px] bg-white p-6 rounded-3xl shadow-2xl border border-gray-50 flex items-center gap-4"
           >
              <div className="w-14 h-14 rounded-full bg-accent-emerald/10 flex items-center justify-center text-accent-emerald text-2xl font-bold">
                 8+
              </div>
              <div>
                 <div className="text-sm font-black text-text-primary">Years Experience</div>
                 <div className="text-[10px] uppercase text-text-secondary tracking-widest">Industry Leadership</div>
              </div>
           </motion.div>
        </motion.div>

        {/* Text Content */}
        <motion.div
           whileInView={{ opacity: 1, x: 0 }}
           initial={{ opacity: 0, x: 50 }}
           viewport={{ once: true }}
           className="space-y-8"
        >
           <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none italic">
                 Growth Architect & <br />
                 <span className="gradient-text">Tech Visionary</span>
              </h2>
              <div className="w-20 h-1.5 bg-primary rounded-full" />
           </div>

           <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
              <p>
                 Hello, I&apos;m **Tishy Patel**. My journey is defined by a relentless pursuit of excellence and a passion for building transformative digital ecosystems. As the Founder & CEO, I bridge the gap between complex technology and real-world business impact.
              </p>
              <p>
                 With deep roots in Gandhinagar, Gujarat, I lead diverse teams across **QUANTIFYRE LLP** and **ENDLESSINFOSYS**, focusing on Artificial Intelligence, Growth Marketing, and scalable software architecture.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                 {[
                    "Strategic Brand Building",
                    "AI Integration Specialist",
                    "Full-Stack Architecture",
                    "Global Growth Strategy"
                 ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-bold text-text-primary">
                       <FiCheckCircle className="text-accent-emerald" />
                       {item}
                    </li>
                 ))}
              </ul>
           </div>

           <Link href="/about" className="btn-pill btn-violet-gradient py-4 px-10 text-lg group w-fit">
              Explore My Entire Story
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
           </Link>
        </motion.div>

      </div>
    </section>
  );
};
