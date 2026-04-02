"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const TechGrid = () => {
  const [mounted, setMounted] = React.useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -100]);

  if (!mounted) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[-5] overflow-hidden opacity-[0.4]"
      aria-hidden="true"
    >
      {/* Moving Dot Grid */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255, 107, 53, 0.05) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      {/* Subtle Circuit Lines */}
      <svg className="absolute inset-0 w-full h-full stroke-primary/5 fill-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          d="M0 20 H30 V50 H100"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M100 80 H70 V50 L30 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 1 }}
        />
        <motion.path
          d="M20 0 V30 H0"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 2 }}
        />
      </svg>

      {/* Dynamic Glow Points */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full blur-[2px]"
            animate={{
              opacity: [0, 0.5, 0],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 2,
            }}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
