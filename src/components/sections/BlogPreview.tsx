"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiClock, FiUser, FiArrowRight } from "react-icons/fi";

const blogs = [
  {
    title: "The Future of AI in Indian Entrepreneurship",
    excerpt: "Exploring how generative AI is reshaping the landscape for founders in Gandhinagar and beyond.",
    category: "Technology",
    readTime: "5 min",
    slug: "ai-indian-entrepreneurship",
    date: "March 28, 2024",
  },
  {
    title: "Scaling QUANTIFYRE: Lessons in Brand Building",
    excerpt: "Key strategies used to establish a strong corporate identity in the competitive tech market.",
    category: "Business",
    readTime: "8 min",
    slug: "scaling-quantifyre-lessons",
    date: "March 15, 2024",
  },
  {
    title: "Digital Transformation for Modern SMEs",
    excerpt: "Why staying ahead of the curve is no longer optional for growth-oriented businesses.",
    category: "Marketing",
    readTime: "6 min",
    slug: "digital-transformation-smes",
    date: "March 02, 2024",
  },
];

export const BlogPreview = () => {
  return (
    <section className="py-24 bg-bg-alt relative">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
           <h2 className="text-4xl md:text-6xl font-black italic tracking-tight">
              Latest <span className="gradient-text">Insights</span>
           </h2>
           <p className="text-lg text-text-secondary">
              Sharing thoughts on tech, leadership, and the evolution of the digital world.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           {blogs.map((post, idx) => (
              <motion.div
                 key={post.slug}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
              >
                 <Link href={`/blogs/${post.slug}`} className="group block h-full">
                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-gray-100 group-hover:-translate-y-2">
                       <div className="aspect-[16/9] bg-bg-card relative overflow-hidden flex items-center justify-center border-b border-gray-50">
                          <div className="text-3xl font-black text-primary/10 select-none group-hover:scale-125 transition-transform duration-700">TISHY BLOG</div>
                          <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                             {post.category}
                          </div>
                       </div>
                       
                       <div className="p-8 flex flex-col flex-grow space-y-4">
                          <div className="flex items-center gap-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                             <span className="flex items-center gap-1"><FiClock /> {post.readTime}</span>
                             <span className="flex items-center gap-1"><FiUser /> Tishy Patel</span>
                          </div>
                          <h3 className="text-xl font-heading font-bold text-text-primary group-hover:text-primary transition-colors leading-tight">
                             {post.title}
                          </h3>
                          <p className="text-text-secondary text-sm line-clamp-3 leading-relaxed flex-grow">
                             {post.excerpt}
                          </p>
                          <div className="pt-4 flex items-center gap-2 text-primary font-bold text-sm">
                             Read Full Story
                             <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                          </div>
                       </div>
                    </div>
                 </Link>
              </motion.div>
           ))}
        </div>
        
        <div className="mt-16 text-center">
           <Link href="/blogs" className="btn-pill border-2 border-primary text-primary hover:bg-primary/5 py-4 px-12 text-lg inline-flex">
              View All Articles
           </Link>
        </div>
      </div>
    </section>
  );
};
