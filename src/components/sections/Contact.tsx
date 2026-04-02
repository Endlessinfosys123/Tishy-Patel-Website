"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

const Instagram = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Linkedin = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
import { supabase } from "@/lib/supabase";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    if (!supabase) {
      alert("Database connection is not configured. Please provide your Supabase Public Anon Key.");
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("contacts")
        .insert([
          {
            ...data,
            created_at: new Date().toISOString(),
          }
        ]);

      if (error) throw error;
      setIsSuccess(true);
    } catch (error: any) {
      // Improved robust logging
      console.error("Submission Error Details:", {
        message: error.message || "Unknown error",
        code: error.code || "No code",
        details: error.details || "No details",
        hint: error.hint || "No hint",
      });

      if (error.code === "PGRST205") {
        alert("CRITICAL ERROR: Database Table 'contacts' is missing.\n\nTo fix this:\n1. Open Supabase SQL Editor\n2. Run the CREATE TABLE script I sent you.\n\nUntil then, messages cannot be saved.");
      } else {
        alert(`Transmission Failure: ${error.message || "Something went wrong. Please check your Supabase connection."}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-32 overflow-hidden bg-dot-grid">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between h-full bg-brand-navy text-white rounded-[40px] p-8 md:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-full h-full bg-brand-gold/10 blur-[120px] pointer-events-none" />
            
            <div className="relative z-10">
              <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-4 inline-block">Direct Channel</span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8">Let's Build the Future Together</h2>
              <p className="text-white/60 text-lg mb-12 leading-relaxed">
                Whether you're looking for AI consultancy, a strategic partnership, or just a technical conversation — my inbox is always open.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Official Email</p>
                    <a href="mailto:info.endlessinfosys@gmail.com" className="text-xl font-heading font-bold">info.endlessinfosys@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-1">WhatsApp / Call</p>
                    <a href="tel:+916356195625" className="text-xl font-heading font-bold">+91 63561 95625</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Base Location</p>
                    <p className="text-xl font-heading font-bold">Gandhinagar, Gujarat, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex gap-4 pt-10 border-t border-white/10">
              <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest self-center mr-4">Connect:</span>
              <a href="https://www.instagram.com/tishypatel3112" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all"><Instagram size={18} /></a>
              <a href="https://in.linkedin.com/in/tishypatelofficial" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all"><Linkedin size={18} /></a>
              <a href="https://wa.me/916356195625" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all"><MessageCircle size={18} /></a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#FAFBFF] rounded-[40px] border border-gray-100 p-8 md:p-14 shadow-sm"
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8">
                  <Send size={48} />
                </div>
                <h3 className="text-3xl font-heading font-bold text-brand-navy mb-4">Message Transmitted!</h3>
                <p className="text-brand-navy/60 text-lg mb-8">Thank you for reaching out. I'll get back to you within 24 business hours.</p>
                <button 
                   onClick={() => setIsSuccess(false)}
                   className="btn-primary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-widest mb-3">Full Name</label>
                    <input 
                       {...register("name")}
                       className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all placeholder:text-gray-300"
                       placeholder="e.g. John Doe"
                    />
                    {errors.name && <span className="text-xs text-red-500 mt-1">{errors.name.message}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-widest mb-3">Professional Email</label>
                    <input 
                       {...register("email")}
                       className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all placeholder:text-gray-300"
                       placeholder="john@example.com"
                    />
                    {errors.email && <span className="text-xs text-red-500 mt-1">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-widest mb-3">Phone (Optional)</label>
                    <input 
                       {...register("phone")}
                       className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all placeholder:text-gray-300"
                       placeholder="+91 XXXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-widest mb-3">Subject</label>
                    <input 
                       {...register("subject")}
                       className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all placeholder:text-gray-300"
                       placeholder="Project Inquiry"
                    />
                    {errors.subject && <span className="text-xs text-red-500 mt-1">{errors.subject.message}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-widest mb-3">Your Message</label>
                  <textarea 
                     {...register("message")}
                     rows={6}
                     className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all placeholder:text-gray-300 resize-none"
                     placeholder="Tell me about your vision..."
                  />
                  {errors.message && <span className="text-xs text-red-500 mt-1">{errors.message.message}</span>}
                </div>

                <p className="text-[10px] text-brand-navy/30 italic">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</p>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary h-16 flex items-center justify-center gap-3 relative overflow-hidden group disabled:opacity-50"
                >
                   {isSubmitting ? (
                     <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                   ) : (
                     <>
                        <span className="relative z-10 uppercase tracking-[0.2em] font-bold">Transmit Message</span>
                        <Send size={18} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </>
                   )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
