"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMaximize2, FiX, FiFilter, FiCamera } from "react-icons/fi";

const categories = ["All", "Events", "Speaking", "Office", "Lifestyle", "Team"];

const images = [
  { id: 1, url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800", caption: "Strategy Session at QUANTIFYRE HQ", category: "Office" },
  { id: 2, url: "https://images.unsplash.com/photo-1475721027181-4217144e1e0a?auto=format&fit=crop&q=80&w=800", caption: "Pitching at the Digital Gujarat Summit", category: "Speaking" },
  { id: 3, url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800", caption: "The ENDLESSINFOSYS Core Team", category: "Team" },
  { id: 4, url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800", caption: "Innovation Workshop 2024", category: "Events" },
  { id: 5, url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800", caption: "Defining The Roadmap 2024", category: "Office" },
  { id: 6, url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800", caption: "Keynote at Gandhinagar Tech Meet", category: "Speaking" },
  { id: 7, url: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&q=80&w=800", caption: "Moments of Reflection", category: "Lifestyle" },
  { id: 8, url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800", caption: "Team Outing - Celebrating Milestones", category: "Team" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [filteredImages, setFilteredImages] = useState(images);
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter(img => img.category === activeCategory));
    }
  }, [activeCategory]);

  return (
    <div className="pt-32 pb-20">
      <div className="section-container space-y-16">
        
        {/* Hero Section */}
        <motion.section 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center space-y-8 max-w-4xl mx-auto mb-20"
        >
           <div className="flex items-center justify-center gap-3 text-primary font-black uppercase tracking-[0.3em] text-sm">
              <FiCamera />
              <span>The Visual Story</span>
           </div>
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-none text-text-primary">
              Photo <span className="gradient-text">Archive</span>
           </h1>
           <p className="text-xl text-text-secondary">
              Capturing moments of growth, partnership, and the 
              architectural evolution of our brands.
           </p>
        </motion.section>

        {/* Filters */}
        <section className="flex flex-wrap items-center justify-center gap-4 py-8 border-y border-gray-100">
           <FiFilter className="text-primary hidden lg:block mr-2" />
           {categories.map((cat) => (
              <button
                 key={cat}
                 onClick={() => setActiveCategory(cat)}
                 className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105" 
                    : "bg-bg-card hover:bg-bg-alt text-text-secondary border border-gray-100"
                 }`}
              >
                 {cat}
              </button>
           ))}
        </section>

        {/* Masonry Grid */}
        <section className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 min-h-[60vh]">
           <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                 <motion.div
                    key={img.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative group cursor-pointer break-inside-avoid"
                    onClick={() => setSelectedImage(img)}
                 >
                    <div className="rounded-[40px] overflow-hidden border border-gray-100 bg-bg-alt shadow-sm transition-all duration-700 hover:shadow-2xl">
                       <img 
                          src={img.url} 
                          alt={img.caption}
                          className="w-full h-auto object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 text-white">
                          <span className="text-[10px] font-black uppercase tracking-widest text-white/80 mb-2">{img.category}</span>
                          <h4 className="text-xl font-black italic tracking-tight">{img.caption}</h4>
                       </div>
                    </div>
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl">
                       <FiMaximize2 size={20} />
                    </div>
                 </motion.div>
              ))}
           </AnimatePresence>
        </section>

        {/* Lightbox Modal */}
        <AnimatePresence>
           {selectedImage && (
              <motion.div
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="fixed inset-0 z-[100] bg-text-primary/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12 cursor-zoom-out"
                 onClick={() => setSelectedImage(null)}
              >
                 <button 
                    className="absolute top-12 right-12 text-white/60 hover:text-white transition-colors p-4"
                    onClick={() => setSelectedImage(null)}
                 >
                    <FiX size={40} />
                 </button>

                 <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="max-w-7xl max-h-full overflow-hidden rounded-[50px] relative cursor-auto"
                    onClick={(e) => e.stopPropagation()}
                 >
                    <img 
                       src={selectedImage.url} 
                       alt={selectedImage.caption}
                       className="w-full h-full object-contain shadow-[0_0_100px_rgba(255,107,53,0.3)]"
                    />
                    <div className="absolute bottom-12 left-12 right-12 bg-white/10 backdrop-blur-md p-8 rounded-[32px] border border-white/20 text-white text-center">
                       <span className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2 block">{selectedImage.category}</span>
                       <h3 className="text-2xl md:text-3xl font-black italic tracking-tight">{selectedImage.caption}</h3>
                    </div>
                 </motion.div>
              </motion.div>
           )}
        </AnimatePresence>

      </div>
    </div>
  );
}
