"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiLinkedin, FiInstagram, FiGlobe } from "react-icons/fi";
import Link from "next/link";
import { MagneticEffect } from "@/components/ui/MagneticEffect";
import { TextScramble } from "@/components/ui/TextScramble";

const socialLinks = [
  { name: "LinkedIn", href: "https://in.linkedin.com/in/tishypatelofficial", icon: FiLinkedin, color: "text-blue-600" },
  { name: "Instagram", href: "https://www.instagram.com/tishypatel3112", icon: FiInstagram, color: "text-pink-600" },
  { name: "Website", href: "https://quantifyre.vercel.app/", icon: FiGlobe, color: "text-amber-500" },
];

const titles = [
  "Founder & CEO",
  "Digital Entrepreneur",
  "Tech Visionary",
  "Growth Architect",
];

export const Hero = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden pt-20">
      <div className="section-container grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="space-y-8"
        >
           <div className="space-y-4">
              <motion.span 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3 }}
                 className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider"
              >
                 Hello, I&apos;m
              </motion.span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight text-text-primary overflow-hidden">
                  <motion.span 
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    Tishy
                  </motion.span> <br />
                  <motion.span 
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="gradient-text inline-block"
                  >
                    Patel
                  </motion.span>
               </h1>
              <div className="flex items-center gap-3 text-2xl md:text-3xl font-heading font-semibold text-text-secondary h-12 overflow-hidden">
                 <span className="text-primary">&gt;</span>
                 <div className="relative h-full flex items-center">
                    <AnimatePresence mode="wait">
                       <motion.span
                          key={titles[index]}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          transition={{ duration: 0.5, ease: "circOut" }}
                          className="absolute left-0 whitespace-nowrap italic"
                       >
                          {titles[index]}
                       </motion.span>
                    </AnimatePresence>
                 </div>
              </div>
           </div>

           <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl">
              Transforming businesses through AI-powered digital innovation. 
              Helping visionary leaders scale at the speed of the future.
           </p>

           <div className="flex flex-wrap items-center gap-6 pt-4">
              <MagneticEffect strength={0.2}>
                 <Link href="/about" className="btn-pill btn-orange-gradient py-4 px-10 text-lg group">
                    Explore My Journey
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                 </Link>
              </MagneticEffect>
              <MagneticEffect strength={0.15}>
                 <Link href="/contact" className="btn-pill border-2 border-primary text-primary hover:bg-primary/5 py-4 px-10 text-lg">
                    Get In Touch
                 </Link>
              </MagneticEffect>
           </div>

           <div className="flex items-center gap-8 pt-8">
              {socialLinks.map((social) => (
                 <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 font-medium transition-all hover:scale-105 ${social.color}`}
                 >
                    <social.icon size={20} />
                    <span className="hidden sm:inline">{social.name}</span>
                 </a>
              ))}
           </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
           animate={{ opacity: 1, scale: 1, rotate: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="relative flex justify-center lg:justify-end"
        >
           <div className="relative w-[340px] h-[340px] md:w-[500px] md:h-[500px] lg:w-[580px] lg:h-[580px]">
              {/* Animated Rings */}
              <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
              />
              <motion.div 
                 animate={{ rotate: -360 }}
                 transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-[-15px] rounded-full border-2 border-dashed border-secondary/20"
              />
              <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-[15px] rounded-full border border-accent-emerald/20"
              />

              {/* Profile Image Wrapper */}
              <div className="absolute inset-[20px] rounded-full overflow-hidden bg-bg-alt border-[10px] border-white shadow-2xl animate-floating flex items-center justify-center">
                 <img 
                    src="/assets/founder.png" 
                    alt="Tishy Patel" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                       (e.target as HTMLImageElement).style.display = 'none';
                       (e.target as HTMLImageElement).parentElement!.style.display = 'flex';
                    }}
                 />
                 {/* Fallback Placeholder (Hidden if image loads) */}
                 <div className="text-center p-8 space-y-4 absolute inset-0 flex flex-col justify-center bg-bg-alt -z-10">
                    <div className="text-6xl font-black text-primary/10 select-none">TISHY</div>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
                    <p className="text-text-secondary text-sm font-medium uppercase tracking-[0.2em]">Founder & CEO</p>
                    <div className="text-6xl font-black text-secondary/10 select-none rotate-180">PATEL</div>
                 </div>
              </div>

              {/* Floating Badges */}
              <motion.div
                 animate={{ y: [0, -10, 0] }}
                 transition={{ duration: 4, repeat: Infinity }}
                 className="absolute top-[10%] right-[-5%] bg-white p-4 rounded-2xl shadow-xl border-l-4 border-primary z-20 flex items-center gap-3 backdrop-blur-sm bg-white/90"
              >
                 <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">Q</div>
                 <div>
                    <div className="text-[10px] uppercase tracking-wider text-text-secondary font-bold">Founder of</div>
                    <div className="text-sm font-black text-text-primary">QUANTIFYRE LLP</div>
                 </div>
              </motion.div>

              <motion.div
                 animate={{ y: [0, 10, 0] }}
                 transition={{ duration: 5, repeat: Infinity }}
                 className="absolute bottom-[20%] left-[-15%] bg-white p-4 rounded-2xl shadow-xl border-l-4 border-secondary z-20 flex items-center gap-3 backdrop-blur-sm bg-white/90"
              >
                 <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">EI</div>
                 <div>
                    <div className="text-[10px] uppercase tracking-wider text-text-secondary font-bold">CEO of</div>
                    <div className="text-sm font-black text-text-primary tracking-tight leading-none">ENDLESSINFOSYS</div>
                 </div>
              </motion.div>
           </div>
        </motion.div>

      </div>
      
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 decorative-blob bg-primary/10 rounded-full blur-[150px]" />
    </section>
  );
};
