"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiSend } from "react-icons/fi";

export const HomeCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="section-container">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative bg-gradient-to-br from-primary to-secondary rounded-[40px] p-12 md:p-24 text-center overflow-hidden"
        >
           {/* Abstract Decorative Elements */}
           <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-10%] right-[-5%] w-64 h-64 border-8 border-white rounded-full" />
              <div className="absolute bottom-[-20%] left-[-10%] w-96 h-96 border-[20px] border-white/20 rounded-full" />
           </div>

           <div className="relative z-10 space-y-8 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white italic tracking-tight leading-tight">
                 Let&apos;s Build Something <br />
                 <span className="text-white/80">Extraordinary Together</span>
              </h2>
              <p className="text-xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
                 Whether it&apos;s a groundbreaking AI venture or a global software ecosystem, 
                 the first step is a conversation. Let’s architect the future.
              </p>
              <div className="pt-6">
                 <Link href="/contact" className="btn-pill bg-white text-primary hover:bg-bg-alt py-5 px-14 text-xl shadow-2xl group border-none">
                    Transmit Message
                    <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 </Link>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};
