"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, animate } from "framer-motion";

const stats = [
  { label: "Years Experience", value: 8, suffix: "+", color: "#FF6B35" },
  { label: "Projects Delivered", value: 50, suffix: "+", color: "#7C3AED" },
  { label: "Global Clients", value: 120, suffix: "+", color: "#10B981" },
  { label: "Brands Built", value: 12, suffix: "+", color: "#F59E0B" },
];

const Counter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      onUpdate(value) {
        setCount(Math.floor(value));
      },
    });
    return () => controls.stop();
  }, [value, duration]);

  return <span>{count}</span>;
};

export const StatsBar = () => {
  return (
    <section className="py-20 bg-white relative">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 items-center justify-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className="relative inline-block mb-4">
                 <div className="text-6xl md:text-8xl font-black tracking-tighter opacity-10 absolute -top-4 -left-4 select-none blur-[2px]" style={{ color: stat.color }}>
                    {stat.value}
                 </div>
                 <div className="text-5xl md:text-7xl font-black tracking-tight relative z-10 flex items-center justify-center" style={{ color: stat.color }}>
                    <Counter value={stat.value} />
                    <span>{stat.suffix}</span>
                 </div>
              </div>
              <div className="text-sm font-black uppercase tracking-[0.2em] text-text-secondary mt-2 group-hover:text-text-primary transition-colors">
                 {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
