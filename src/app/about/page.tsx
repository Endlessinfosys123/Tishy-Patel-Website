"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FiUser, FiMapPin, FiPhone, FiMail, FiCalendar, FiBriefcase, 
  FiCheckCircle, FiAward, FiHeart, FiCode, FiSmartphone, FiCpu, 
  FiTrendingUp, FiLayout
} from "react-icons/fi";

const personalInfo = {
  fullName: "Tishy Patel",
  alsoKnownAs: "Tishy Patel",
  location: "Gandhinagar, Gujarat, India",
  phones: ["+91 63561 95625", "+91 77780 95625", "+91 73830 95625"],
  email: "Info.endlessinfosys@gmail.com",
  companies: [
    { name: "QUANTIFYRE LLP", id: "ACG-0636", date: "14 March 2024" },
    { name: "ENDLESSINFOSYS", info: "BY QUANTIFYRE LLP" }
  ],
};

const timeline = [
  { year: "2024", title: "QUANTIFYRE LLP", description: "Founded to pioneer AI integration and strategic digital growth.", icon: FiBriefcase, color: "#FF6B35" },
  { year: "2023", title: "Global Expansion", description: "Scaled software solutions to international markets through ENDLESSINFOSYS.", icon: FiTrendingUp, color: "#7C3AED" },
  { year: "2021", title: "Tech Architecture", description: "Led various large-scale web and mobile development projects.", icon: FiLayout, color: "#10B981" },
  { year: "2018", title: "Digital Journey Begins", description: "Started professional career in software engineering and digital marketing.", icon: FiCode, color: "#3B82F6" },
];

const skills = [
  { name: "AI & Tech", icon: FiCpu, color: "#FF6B35" },
  { name: "Web Development", icon: FiCode, color: "#7C3AED" },
  { name: "App Development", icon: FiSmartphone, color: "#10B981" },
  { name: "Brand Building", icon: FiAward, color: "#F59E0B" },
  { name: "Business Strategy", icon: FiBriefcase, color: "#3B82F6" },
  { name: "Digital Marketing", icon: FiTrendingUp, color: "#FF6B35" },
];

const values = [
  { title: "Innovation", description: "Constant evolution and creative problem solving.", icon: FiCpu, color: "#FF6B35" },
  { title: "Integrity", description: "Commitment to honesty and ethical leadership.", icon: FiHeart, color: "#7C3AED" },
  { title: "Growth", description: "Fostering continuous learning and expansion.", icon: FiTrendingUp, color: "#10B981" },
  { title: "Impact", description: "Creating meaningful change through technology.", icon: FiAward, color: "#3B82F6" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container">
        
        {/* Header */}
        <motion.div 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-20 text-center space-y-4"
        >
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter">
              The <span className="gradient-text">Architect</span>
           </h1>
           <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              A narrative of vision, persistence, and the relentless drive to innovate.
           </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           
           {/* Left: Bio & Story */}
           <div className="lg:col-span-2 space-y-12">
              <motion.div
                 variants={containerVariants}
                 initial="hidden"
                 whileInView="visible"
                 viewport={{ once: true }}
                 className="space-y-6 text-lg text-text-secondary leading-relaxed"
              >
                 <motion.h2 variants={itemVariants} className="text-3xl font-black text-text-primary italic">My Story</motion.h2>
                 <motion.p variants={itemVariants}>
                    I am **Tishy Patel**, a digital entrepreneur dedicated to bridging the frontier between visionary ideas and robust technical execution. Based in the rapidly growing hub of Gandhinagar, Gujarat, my journey has been defined by a deep-seated belief that technology is the most powerful tool for human progress.
                 </motion.p>
                 <motion.p variants={itemVariants}>
                    As the Founder & CEO of **QUANTIFYRE LLP** and **ENDLESSINFOSYS**, I oversee a diverse portfolio of initiatives that range from cutting-edge AI research to global software delivery. My approach is rooted in &quot;The Future, Faster&quot;—a commitment to accelerating transformation for our clients and the industry at large.
                 </motion.p>
                 <motion.div variants={itemVariants} className="bg-bg-alt p-8 rounded-[32px] border border-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-primary/20 blur-[40px] rounded-full" />
                    <p className="font-heading font-bold text-xl text-text-primary italic relative z-10">
                       &quot;Success is not just about building companies; it&apos;s about building ecosystems where innovation thrives and impact is measurable.&quot;
                    </p>
                 </motion.div>
              </motion.div>

              {/* Skills Grid */}
              <motion.div
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 className="space-y-8"
              >
                 <h2 className="text-3xl font-black text-text-primary italic">Expertise</h2>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {skills.map((skill, idx) => (
                       <motion.div
                          key={skill.name}
                          whileHover={{ scale: 1.05 }}
                          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-4 transition-all"
                       >
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white shadow-lg shadow-black/5" style={{ backgroundColor: skill.color }}>
                             <skill.icon />
                          </div>
                          <span className="font-bold text-text-primary text-sm text-center">{skill.name}</span>
                       </motion.div>
                    ))}
                 </div>
              </motion.div>

              {/* Values */}
              <div className="space-y-8">
                 <h2 className="text-3xl font-black text-text-primary italic">Core Values</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {values.map((v) => (
                       <div key={v.title} className="flex gap-5 p-6 bg-bg-card rounded-2xl border border-gray-50">
                          <div className="text-3xl" style={{ color: v.color }}><v.icon /></div>
                          <div>
                             <h4 className="font-bold text-text-primary">{v.title}</h4>
                             <p className="text-sm text-text-secondary leading-relaxed">{v.description}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Right: Info Card & Timeline */}
           <div className="space-y-12">
              
              {/* Personal Info Card */}
              <motion.div
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="premium-card space-y-8 bg-white border-primary/20 shadow-2xl shadow-primary/5"
              >
                  <div className="relative group">
                     <div className="w-full aspect-[4/5] rounded-[32px] overflow-hidden bg-bg-alt border-8 border-white shadow-xl relative">
                        <img 
                           src="/assets/founder.png" 
                           alt="Tishy Patel" 
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                           <h3 className="text-2xl font-black text-white leading-tight">{personalInfo.fullName}</h3>
                           <p className="text-[10px] font-bold text-white/80 uppercase tracking-[0.2em] mt-2">Founder & CEO</p>
                        </div>
                     </div>
                  </div>

                 <div className="space-y-4">
                    <div className="flex items-center gap-3">
                       <FiMapPin className="text-primary" />
                       <span className="text-sm font-medium text-text-secondary">{personalInfo.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <FiMail className="text-secondary" />
                       <span className="text-sm font-medium text-text-secondary">{personalInfo.email}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                       {personalInfo.phones.map(p => (
                          <div key={p} className="flex items-center gap-3">
                             <FiPhone className="text-accent-emerald" />
                             <span className="text-sm font-medium text-text-secondary">{p}</span>
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="pt-6 border-t border-gray-100">
                    <p className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-3">Enterprise Registrations</p>
                    {personalInfo.companies.map(c => (
                       <div key={c.name} className="mb-2">
                          <p className="text-sm font-black text-text-primary">{c.name}</p>
                          <p className="text-[10px] text-text-secondary">{c.id || c.info} {c.date && `• ${c.date}`}</p>
                       </div>
                    ))}
                 </div>


              </motion.div>

              {/* Timeline */}
              <div className="space-y-8">
                 <h2 className="text-2xl font-black text-text-primary italic">Journey</h2>
                 <div className="relative pl-8 space-y-10">
                    <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100" />
                    {timeline.map((item, idx) => (
                       <div key={idx} className="relative">
                          <div className="absolute left-[-28px] top-1 w-[24px] h-[24px] rounded-full bg-white border-4 flex items-center justify-center z-10" style={{ borderColor: item.color }}>
                             <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                          </div>
                          <div>
                             <span className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: item.color }}>{item.year}</span>
                             <h4 className="font-bold text-text-primary">{item.title}</h4>
                             <p className="text-xs text-text-secondary mt-1">{item.description}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

           </div>
        </div>

      </div>
    </div>
  );
}
