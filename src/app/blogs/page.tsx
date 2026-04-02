"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FiSearch, FiClock, FiUser, FiArrowRight, FiFilter } from "react-icons/fi";

const categories = ["All", "Business", "Technology", "Marketing", "Personal Growth", "Entrepreneurship"];

const blogs = [
  {
    title: "The Future of AI in Indian Entrepreneurship",
    excerpt: "Exploring how generative AI is reshaping the landscape for founders in Gandhinagar and beyond. From automation to creative strategy.",
    category: "Technology",
    readTime: "5 min",
    slug: "ai-indian-entrepreneurship",
    date: "March 28, 2024",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Scaling QUANTIFYRE: Lessons in Brand Building",
    excerpt: "Key strategies used to establish a strong corporate identity in the competitive tech market of Gujarat.",
    category: "Business",
    readTime: "8 min",
    slug: "scaling-quantifyre-lessons",
    date: "March 15, 2024",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Digital Transformation for Modern SMEs",
    excerpt: "Why staying ahead of the curve is no longer optional for growth-oriented businesses in the digital age.",
    category: "Marketing",
    readTime: "6 min",
    slug: "digital-transformation-smes",
    date: "March 02, 2024",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Leadership in the Post-Pandemic Era",
    excerpt: "Refining the role of a founder when leading remote and hybrid teams in a rapidly changing world.",
    category: "Personal Growth",
    readTime: "7 min",
    slug: "leadership-post-pandemic",
    date: "Feb 20, 2024",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
  },
];

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredBlogs, setFilteredBlogs] = useState(blogs);

  useEffect(() => {
    let result = blogs;
    if (activeCategory !== "All") {
      result = result.filter(blog => blog.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter(blog => 
         blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredBlogs(result);
  }, [activeCategory, searchQuery]);

  return (
    <div className="pt-32 pb-20">
      <div className="section-container space-y-16">
        
        {/* Hero Section */}
        <motion.section 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center space-y-8 max-w-4xl mx-auto mb-20"
        >
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-none text-text-primary">
              The <span className="gradient-text">Studio</span> Log
           </h1>
           <p className="text-xl text-text-secondary">
              Deep dives into technology, business strategy, and the 
              personal philosophies that drive innovation.
           </p>
        </motion.section>

        {/* Search & Filters */}
        <section className="flex flex-col lg:flex-row gap-8 items-center justify-between border-b border-gray-100 pb-12">
           <div className="relative w-full lg:w-96 group">
              <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors" />
              <input 
                 type="text" 
                 placeholder="Search articles..."
                 className="w-full bg-bg-alt border border-gray-100 rounded-full py-4 pl-14 pr-6 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>

           <div className="flex flex-wrap items-center justify-center gap-3">
              <FiFilter className="text-primary hidden lg:block mr-2" />
              {categories.map((cat) => (
                 <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
                       activeCategory === cat 
                       ? "bg-primary text-white shadow-xl shadow-primary/20" 
                       : "bg-bg-card hover:bg-bg-alt text-text-secondary"
                    }`}
                 >
                    {cat}
                 </button>
              ))}
           </div>
        </section>

        {/* Featured Post (Latest) */}
        {!searchQuery && activeCategory === "All" && (
           <section className="group">
              <Link href={`/blogs/${blogs[0].slug}`} className="block">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-[50px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
                    <div className="aspect-[16/9] lg:aspect-auto h-full overflow-hidden">
                       <img 
                          src={blogs[0].image} 
                          alt={blogs[0].title}
                          className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                       />
                    </div>
                    <div className="p-10 md:p-16 flex flex-col justify-center space-y-6">
                       <div className="flex items-center gap-4">
                          <span className="bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">Featured</span>
                          <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">{blogs[0].date}</span>
                       </div>
                       <h2 className="text-3xl md:text-5xl font-black italic leading-[1.1] text-text-primary group-hover:text-primary transition-colors">
                          {blogs[0].title}
                       </h2>
                       <p className="text-lg text-text-secondary leading-relaxed">
                          {blogs[0].excerpt}
                       </p>
                       <div className="flex items-center gap-6 pt-4">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-text-secondary uppercase tracking-[0.1em]">
                             <FiClock /> {blogs[0].readTime} read
                          </div>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-text-secondary uppercase tracking-[0.1em]">
                             <FiUser /> Tishy Patel
                          </div>
                       </div>
                       <div className="flex items-center gap-3 text-primary font-black italic pt-4">
                          Read The Full Article
                          <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                       </div>
                    </div>
                 </div>
              </Link>
           </section>
        )}

        {/* Articles Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           <AnimatePresence mode="popLayout">
              {filteredBlogs.map((blog, idx) => (
                 <motion.div
                    key={blog.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05 }}
                 >
                    <Link href={`/blogs/${blog.slug}`} className="group block h-full">
                       <div className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl hover:border-r-4 hover:border-secondary transition-all duration-500 flex flex-col h-full border border-gray-100 group-hover:-translate-y-3">
                          <div className="aspect-[4/3] relative overflow-hidden bg-bg-alt">
                             <img 
                                src={blog.image} 
                                alt={blog.title} 
                                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                             />
                             <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-sm shadow-xl rounded-full text-[10px] font-black uppercase tracking-widest text-text-primary border border-white">
                                {blog.category}
                             </div>
                          </div>
                          
                          <div className="p-10 flex flex-col flex-grow space-y-6">
                             <div className="flex items-center justify-between text-[10px] font-black text-text-secondary uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><FiClock className="text-secondary" /> {blog.readTime}</span>
                                <span>{blog.date}</span>
                             </div>
                             <h3 className="text-2xl font-black italic text-text-primary group-hover:text-secondary transition-colors leading-tight">
                                {blog.title}
                             </h3>
                             <p className="text-text-secondary text-sm line-clamp-3 leading-relaxed flex-grow">
                                {blog.excerpt}
                             </p>
                             <div className="pt-4 flex items-center gap-2 text-secondary font-black italic">
                                Transmit Access
                                <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                             </div>
                          </div>
                       </div>
                    </Link>
                 </motion.div>
              ))}
           </AnimatePresence>
        </section>

        {/* Empty State */}
        {filteredBlogs.length === 0 && (
           <div className="text-center py-20 bg-bg-alt rounded-[40px] border-2 border-dashed border-gray-200">
              <p className="text-xl font-bold text-text-secondary italic">No articles found matching your criteria.</p>
              <button 
                 onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
                 className="mt-6 text-primary font-black uppercase underline decoration-2 underline-offset-4"
              >
                 Reset All Filters
              </button>
           </div>
        )}

      </div>
    </div>
  );
}
