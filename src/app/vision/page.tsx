"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FiTarget, FiEye, FiZap, FiLayout, FiTrendingUp, FiActivity, 
  FiGlobe, FiUsers, FiAward, FiMessageCircle 
} from "react-icons/fi";

const coreValues = [
  { title: "Innovation", description: "Constantly pushing the boundaries of what's possible through AI and cutting-edge tech.", icon: FiZap, color: "#FF6B35" },
  { title: "Integrity", description: "Building trust through transparency, honesty, and ethical decision-making in every venture.", icon: FiAward, color: "#7C3AED" },
  { title: "Growth", description: "A relentless pursuit of scalability, both for our internal ventures and our global clients.", icon: FiTrendingUp, color: "#10B981" },
  { title: "Excellence", description: "Demanding the highest quality in engineering, design, and strategic execution.", icon: FiAward, color: "#F59E0B" },
  { title: "Collaboration", description: "Harnessing the collective intelligence of diverse teams to solve complex problems.", icon: FiUsers, color: "#3B82F6" },
  { title: "Impact", description: "Measuring success by the positive change we create in the digital and physical world.", icon: FiGlobe, color: "#FF6B35" },
];

const impactGoals = [
  { label: "Entrepreneurs Empowered", value: "10,000+", icon: FiUsers, color: "#FF6B35" },
  { label: "Global Markets Entered", value: "25+", icon: FiGlobe, color: "#7C3AED" },
  { label: "Digital Solutions Delivered", value: "500+", icon: FiLayout, color: "#10B981" },
  { label: "Community Impact Score", value: "95%", icon: FiActivity, color: "#3B82F6" },
];

export default function VisionPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container space-y-32">
        
        {/* Mission Statement */}
        <motion.section 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="text-center space-y-12 max-w-5xl mx-auto"
        >
           <div className="flex items-center justify-center gap-3 text-primary font-black uppercase tracking-[0.3em] text-sm">
              <FiTarget />
              <span>The Mission</span>
           </div>
           <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter leading-[1.1] text-text-primary">
              To architect a <span className="gradient-text">future</span> where technology and human potential converge to create <span className="underline decoration-accent-amber decoration-4">limitless impact</span>.
           </h1>
           <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </motion.section>

        {/* Vision Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-[60px] bg-bg-alt border border-gray-100 flex items-center justify-center overflow-hidden"
           >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/5" />
              <div className="relative text-center p-12 space-y-8">
                 <FiEye className="text-9xl text-primary/10 mx-auto" />
                 <h2 className="text-4xl font-black italic">The Vision</h2>
                 <p className="text-xl text-text-secondary leading-relaxed">
                    By 2030, QUANTIFYRE and ENDLESSINFOSYS will be global benchmarks 
                    for AI-driven innovation, powering the infrastructure of the digital economy 
                    with integrity and excellence.
                 </p>
              </div>
              {/* Decorative Rings */}
              <div className="absolute top-[-20%] right-[-20%] w-64 h-64 border-8 border-primary/10 rounded-full animate-pulse" />
              <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 border-[12px] border-secondary/10 rounded-full animate-bounce" style={{ animationDuration: '4s' }} />
           </motion.div>

           <div className="space-y-10">
              <div className="flex items-center gap-3 text-secondary font-black uppercase tracking-[0.3em] text-sm">
                 <FiMessageCircle />
                 <span>The Philosophy</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-heading font-black italic leading-tight">
                 Leading with <span className="text-primary">Intent</span>, Building with <span className="text-secondary">Precision</span>.
              </h3>
              <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                 <p>
                    My philosophy is simple: **Action over abstraction**. We don&apos;t just predict the future; we build the systems that define it. This requires a unique blend of strategic foresight and engineering rigor.
                 </p>
                 <blockquote className="border-l-4 border-accent-amber pl-6 italic font-heading text-2xl text-text-primary">
                    &quot;Technology is the leverage, but human values are the pivot.&quot;
                 </blockquote>
                 <p>
                    Every brand we build, every line of code we ship, and every strategy we consult on is a step towards a more efficient, creative, and connected world.
                 </p>
              </div>
           </div>
        </section>

        {/* Core Values Grid */}
        <section className="space-y-16">
           <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter">Core <span className="gradient-text">Values</span></h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                 The non-negotiable principles that guide every decision at QUANTIFYRE.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreValues.map((value, idx) => (
                 <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="premium-card group hover:border-primary/30"
                 >
                    <div className="space-y-6">
                       <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl text-white shadow-lg shadow-black/5 transition-transform group-hover:rotate-12" style={{ backgroundColor: value.color }}>
                          <value.icon />
                       </div>
                       <h4 className="text-2xl font-black italic">{value.title}</h4>
                       <p className="text-text-secondary text-sm leading-relaxed">
                          {value.description}
                       </p>
                    </div>
                 </motion.div>
              ))}
           </div>
        </section>

        {/* Impact Goals */}
        <section className="bg-bg-alt rounded-[60px] p-12 md:p-24 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full" />
           
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                 <h2 className="text-4xl md:text-5xl font-black italic tracking-tight">The <span className="gradient-text">Impact</span> Goals</h2>
                 <p className="text-lg text-text-secondary leading-relaxed">
                    We don&apos;t just aim for profit; we aim for global influence. These are the metrics we 
                    use to track our contribution to the evolving tech landscape.
                 </p>
                 <div className="grid grid-cols-2 gap-8">
                    {impactGoals.map((goal) => (
                       <div key={goal.label} className="space-y-2">
                          <div className="text-3xl md:text-4xl font-black" style={{ color: goal.color }}>{goal.value}</div>
                          <div className="text-[10px] uppercase font-black tracking-widest text-text-secondary">{goal.label}</div>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md p-10 rounded-[40px] border border-white shadow-2xl relative">
                 <h3 className="text-2xl font-black italic mb-6">Join The Vision</h3>
                 <p className="text-text-secondary mb-8 leading-relaxed">
                    We are always looking for collaborators, thinkers, and builders who resonate with our mission. 
                    Let’s discuss how we can create value together.
                 </p>
                 <div className="flex flex-col gap-4">
                    <button className="btn-pill btn-orange-gradient py-4 w-full">Strategic Partnership</button>
                    <button className="btn-pill border-2 border-primary text-primary py-4 w-full">Investment Inquiry</button>
                 </div>
              </div>
           </div>
        </section>

      </div>
    </div>
  );
}
