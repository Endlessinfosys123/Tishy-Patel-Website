"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { 
  FiArrowLeft, FiClock, FiUser, FiCalendar, FiShare2, FiTwitter, 
  FiLinkedin, FiInstagram, FiMessageCircle, FiChevronRight, FiArrowRight 
} from "react-icons/fi";

const post = {
  title: "The Future of AI in Indian Entrepreneurship",
  category: "Technology",
  date: "March 28, 2024",
  readTime: "5 min",
  author: "Tishy Patel",
  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
  content: `
    <p>The dawn of Artificial Intelligence is no longer a distant theoretical horizon; it is the current reality reshaping how we build, scale, and manage businesses. For entrepreneurs in India, particularly in emerging tech hubs like Gandhinagar, the leverage provided by AI is the ultimate equalizer.</p>
    
    <h2>The Leverage of Automation</h2>
    <p>In our journey at QUANTIFYRE LLP, we have seen firsthand how integrating machine learning models into traditional marketing and operations can shave months off a brand's growth timeline. It's not about replacing humans; it's about augmenting our natural strategic capabilities.</p>
    
    <blockquote>"AI is not a tool; it's a teammate that never sleeps, never forgets, and always learns."</blockquote>
    
    <h2>Why Gandhinagar is the Perfect Ground</h2>
    <p>Gujarat's tech infrastructure is rapidly evolving. With world-class connectivity and a growing talent pool, we are perfectly positioned to lead the next wave of AI products. Our goal is to move from being a 'service' hub to a 'product' benchmark.</p>
    
    <h3>Key Takeaways for Founders:</h3>
    <ul>
      <li>Automate mundane tasks to free up creative bandwidth.</li>
      <li>Use predictive analytics to understand customer behavior before they act.</li>
      <li>Focus on ethical AI—transparency builds long-term brand trust.</li>
    </ul>
    
    <p>The future belongs to those who move the fastest, but also to those who move the most strategically. Let's build it together.</p>
  `,
};

const relatedPosts = [
  { title: "Scaling QUANTIFYRE: Lessons in Brand Building", slug: "scaling-quantifyre-lessons", category: "Business" },
  { title: "Digital Transformation for Modern SMEs", slug: "digital-transformation-smes", category: "Marketing" },
];

export default function SingleBlogPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="pt-32 pb-20">
      {/* Reading Progress Bar */}
      <motion.div 
         className="fixed top-0 left-0 right-0 h-1.5 bg-primary origin-left z-[70]"
         style={{ scaleX }}
      />

      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        {/* Back Link */}
        <Link href="/blogs" className="group inline-flex items-center gap-3 text-text-secondary hover:text-primary font-black uppercase tracking-widest text-xs mb-12 transition-colors">
           <FiArrowLeft className="group-hover:-translate-x-2 transition-transform" />
           Back to Articles
        </Link>

        {/* Post Header */}
        <header className="space-y-8 mb-16 text-center md:text-left">
           <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full">{post.category}</span>
              <div className="flex items-center gap-2 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                 <FiCalendar className="text-secondary" /> {post.date}
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                 <FiClock className="text-accent-emerald" /> {post.readTime}
              </div>
           </div>
           
           <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter leading-tight text-text-primary">
              {post.title}
           </h1>

           <div className="flex items-center justify-center md:justify-start gap-4 p-4 bg-bg-alt rounded-3xl border border-gray-100 w-fit">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-black text-xl">TP</div>
              <div className="text-left">
                 <p className="text-xs font-black uppercase tracking-widest text-text-primary leading-none">By {post.author}</p>
                 <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mt-1">Founder & CEO</p>
              </div>
           </div>
        </header>

        {/* Featured Image */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="aspect-[21/9] rounded-[40px] overflow-hidden mb-16 shadow-2xl relative"
        >
           <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
           
           {/* Sidebar: Sharing (Desktop) */}
           <aside className="hidden lg:block lg:col-span-1 sticky top-32 h-fit space-y-8">
              <div className="flex flex-col gap-6 text-text-secondary">
                 <p className="text-[10px] font-black uppercase tracking-widest rotate-180 [writing-mode:vertical-lr] mx-auto text-primary">Transmit Access</p>
                 <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"><FiTwitter size={18} /></button>
                 <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"><FiLinkedin size={18} /></button>
                 <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"><FiShare2 size={18} /></button>
              </div>
           </aside>

           {/* Main Body Content */}
           <div className="lg:col-span-11 space-y-12">
              <article 
                 className="prose prose-lg prose-slate max-w-none 
                 prose-headings:font-heading prose-headings:font-black prose-headings:italic 
                 prose-h2:text-4xl prose-h2:tracking-tight prose-h2:text-text-primary
                 prose-p:text-text-secondary prose-p:leading-relaxed prose-p:text-lg
                 prose-blockquote:border-l-primary prose-blockquote:bg-bg-alt prose-blockquote:p-8 prose-blockquote:rounded-3xl prose-blockquote:font-bold prose-blockquote:text-2xl prose-blockquote:italic
                 prose-ul:list-disc prose-li:text-text-secondary prose-li:font-medium
                 prose-strong:text-text-primary"
                 dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags & Footer Sharing */}
              <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
                 <div className="flex flex-wrap gap-2">
                    {["AI", "Innovation", "India", "Startups"].map(tag => (
                       <span key={tag} className="px-4 py-2 bg-bg-card rounded-full text-xs font-bold text-text-secondary hover:text-primary transition-colors cursor-default">#{tag}</span>
                    ))}
                 </div>
                 <div className="flex items-center gap-4">
                    <p className="text-xs font-black uppercase tracking-widest text-text-secondary">Direct Channel:</p>
                    <div className="flex gap-4">
                       <button className="text-text-secondary hover:text-primary transition-colors"><FiTwitter size={20} /></button>
                       <button className="text-text-secondary hover:text-primary transition-colors"><FiLinkedin size={20} /></button>
                       <button className="text-text-secondary hover:text-primary transition-colors"><FiInstagram size={20} /></button>
                    </div>
                 </div>
              </div>

              {/* Author Box */}
              <div className="bg-bg-alt rounded-[40px] p-8 md:p-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full translate-x-1/2 -translate-y-1/2" />
                 <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white shrink-0">
                       <img 
                          src="/assets/founder.png" 
                          alt="Tishy Patel" 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                       />
                    </div>
                    <div className="space-y-4">
                       <div>
                          <h4 className="text-2xl font-black italic tracking-tight">{post.author}</h4>
                          <p className="text-xs font-black uppercase tracking-widest text-primary">The Visionary Force</p>
                       </div>
                       <p className="text-sm text-text-secondary leading-relaxed font-bold">
                          Founder & CEO at QUANTIFYRE LLP and ENDLESSINFOSYS. Passionate about AI, business acceleration, and building the future hubs of global technology in Gujarat.
                       </p>
                       <Link href="/about" className="inline-flex items-center gap-2 font-black italic text-sm text-text-primary hover:text-primary transition-colors">Digital Identity <FiChevronRight /></Link>
                    </div>
                 </div>
              </div>

              {/* Related Posts */}
              <div className="space-y-8 pt-12">
                 <h2 className="text-3xl font-black italic tracking-tight">Access <span className="gradient-text">Succession</span> Log</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {relatedPosts.map(rel => (
                       <Link 
                          key={rel.slug}
                          href={`/blogs/${rel.slug}`} 
                          className="p-8 bg-white border border-gray-100 rounded-[32px] group hover:shadow-2xl transition-all"
                       >
                          <span className="text-[10px] font-black uppercase text-secondary tracking-widest mb-3 block">{rel.category}</span>
                          <h4 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">{rel.title}</h4>
                          <div className="mt-6 flex items-center gap-2 font-black italic text-xs text-text-secondary group-hover:text-primary transition-colors ring-offset-2">
                             Access Entry <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                          </div>
                       </Link>
                    ))}
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
}
