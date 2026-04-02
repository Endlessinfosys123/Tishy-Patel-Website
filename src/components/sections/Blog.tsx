"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const blogPosts = [
  {
    title: "The Silent Revolution: AI in Gandhinagar's Industrial Hub",
    excerpt: "How Gujarat's capital is becoming a silent powerhouse for AI innovation and digital automation.",
    category: "Technology",
    author: "Tishy Patel",
    date: "Mar 15, 2024",
    readTime: "8 min",
    featured: true,
  },
  {
    title: "Scaling a Startup in the AI Era: Hard Lessons Learned",
    excerpt: "The first 3 years of building QUANTIFYRE LLP and the pivotal moments that changed everything.",
    category: "Business",
    author: "Tishy Patel",
    date: "Feb 10, 2024",
    readTime: "12 min",
  },
  {
    title: "Ethical AI: Why Data Sovereignty Matters for You",
    excerpt: "Exploring the importance of data privacy in the age of global machine learning models.",
    category: "Insight",
    author: "Tishy Patel",
    date: "Jan 05, 2024",
    readTime: "6 min",
  },
];

export const Blog = () => {
  return (
    <section id="blog" className="bg-[#FBFCFF] py-32 overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-4 inline-block">Official Insights</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Thought Leadership</h2>
            <p className="text-brand-navy/60 text-lg">
              Exploring the intersection of artificial intelligence, business strategy, and digital evolution.
            </p>
          </div>
          <motion.div
            whileHover={{ x: 5 }}
            className="group flex items-center gap-3 text-brand-navy font-bold text-sm tracking-widest uppercase cursor-pointer"
          >
            <Link href="/blog">View Full Notebook</Link>
            <ArrowRight size={20} className="text-brand-gold" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Featured Post */}
          {blogPosts.filter(p => p.featured).map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-12 group mb-8"
            >
              <div className="bg-white rounded-[40px] border border-gray-100 overflow-hidden flex flex-col lg:flex-row shadow-sm hover:shadow-2xl transition-all duration-700 h-full">
                <div className="lg:w-1/2 aspect-video lg:aspect-auto bg-gray-100 relative group-hover:scale-105 transition-transform duration-1000">
                   <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/30 to-transparent flex items-center justify-center p-12 text-center">
                     <span className="text-brand-navy/10 font-heading text-6xl select-none">FEATURED</span>
                   </div>
                </div>
                <div className="lg:w-1/2 p-8 md:p-14 flex flex-col justify-center">
                   <div className="flex items-center gap-4 mb-6">
                      <span className="px-4 py-1 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest rounded-full">{post.category}</span>
                      <div className="flex items-center gap-2 text-brand-navy/40 text-[10px] font-bold uppercase tracking-widest">
                         <Calendar size={12} />
                         <span>{post.date}</span>
                      </div>
                   </div>
                   <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-8 group-hover:text-brand-gold transition-colors tracking-tight">
                     {post.title}
                   </h3>
                   <p className="text-lg text-brand-navy/60 leading-relaxed mb-10 max-w-xl italic">
                     "{post.excerpt}"
                   </p>
                   <div className="flex items-center justify-between mt-auto pt-8 border-t border-gray-50">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-brand-navy/5 flex items-center justify-center">
                          <User size={18} className="text-brand-navy/40" />
                        </div>
                        <span className="text-sm font-bold text-brand-navy">{post.author}</span>
                      </div>
                      <span className="text-[10px] font-bold text-brand-navy/30 tracking-widest uppercase">{post.readTime} Read</span>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Regular Posts Grid */}
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8">
             {blogPosts.filter(p => !p.featured).map((post, idx) => (
               <motion.div
                 key={idx}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="bg-white rounded-[35px] border border-gray-100 p-8 md:p-10 flex flex-col h-full hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group"
               >
                 <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest">{post.category}</span>
                    <span className="text-[10px] uppercase font-bold text-brand-navy/30 tracking-widest">{post.date}</span>
                 </div>
                 <h4 className="text-2xl font-heading font-bold text-brand-navy mb-6 group-hover:text-brand-gold transition-colors">{post.title}</h4>
                 <p className="text-brand-navy/60 text-sm leading-relaxed mb-8 flex-grow">
                   {post.excerpt}
                 </p>
                 <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <div className="flex items-center gap-4">
                       <span className="text-xs font-bold text-brand-navy">By {post.author}</span>
                    </div>
                    <Link href={`/blog/post-${idx}`} className="text-brand-gold group-hover:translate-x-2 transition-transform">
                       <ArrowRight size={20} />
                    </Link>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};
