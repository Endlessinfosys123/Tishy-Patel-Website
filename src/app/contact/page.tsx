"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  FiMail, FiPhone, FiMapPin, FiSend, FiLinkedin, 
  FiInstagram, FiTwitter, FiGlobe, FiCheckCircle 
} from "react-icons/fi";
import { supabase } from "@/lib/supabase";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  { label: "Direct Email", value: "Info.endlessinfosys@gmail.com", icon: FiMail, color: "#FF6B35" },
  { label: "Enterprise Line 1", value: "+91 63561 95625", icon: FiPhone, color: "#7C3AED" },
  { label: "Enterprise Line 2", value: "+91 77780 95625", icon: FiPhone, color: "#10B981" },
  { label: "Global HQ", value: "B-402, The Landmark, Opp. Kansar Hotel, Kudasan, Gandhinagar, Gujarat - 382421", icon: FiMapPin, color: "#3B82F6" },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://in.linkedin.com/in/tishypatelofficial", icon: FiLinkedin, color: "#0077B5" },
  { name: "Instagram", href: "https://www.instagram.com/tishypatel3112", icon: FiInstagram, color: "#E4405F" },
  { name: "Website", href: "https://quantifyre.vercel.app/", icon: FiGlobe, color: "#D4AF37" },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    if (!supabase) {
      alert("Supabase integration is not fully configured. Please provide your Public Anon Key in .env.local");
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
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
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
    <div className="pt-32 pb-20">
      <div className="section-container space-y-24">
        
        {/* Header */}
        <motion.section 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center space-y-8 max-w-4xl mx-auto"
        >
           <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-2 rounded-full font-black uppercase tracking-[0.2em] text-xs">
              <FiMail />
              <span>Direct Bridge</span>
           </div>
           <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-none text-text-primary">
              Contact <span className="gradient-text">Tishy</span>
           </h1>
           <p className="text-xl text-text-secondary">
              Let&apos;s build the future together. Reach out for strategic 
              consultations, brand partnerships, or technological research.
           </p>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
           
           {/* Left: Contact Info */}
           <div className="lg:col-span-5 space-y-12">
              <div className="space-y-6">
                 <h2 className="text-4xl font-black italic tracking-tight">The <span className="text-primary">Location</span> Log</h2>
                 <p className="text-text-secondary leading-relaxed">
                    Based in the heart of Gandhinagar, Gujarat—the burgeoning center for 
                    innovation and strategic technology expansion in India.
                 </p>
              </div>

              <div className="space-y-8">
                 {contactInfo.map((info, idx) => (
                    <motion.div
                       key={info.label}
                       initial={{ opacity: 0, x: -20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       transition={{ delay: idx * 0.1 }}
                       className="flex gap-6 group hover:translate-x-2 transition-transform"
                    >
                       <div 
                          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl text-white shadow-xl shadow-black/5 shrink-0"
                          style={{ backgroundColor: info.color }}
                       >
                          <info.icon />
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-50">{info.label}</p>
                          <p className="text-lg font-bold text-text-primary leading-tight">{info.value}</p>
                       </div>
                    </motion.div>
                 ))}
              </div>

              <div className="space-y-6 pt-12 border-t border-gray-100">
                 <h4 className="text-lg font-black italic">Connect Digitally</h4>
                 <div className="flex gap-4">
                    {socialLinks.map((social) => (
                       <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-text-secondary hover:text-white transition-all shadow-sm hover:shadow-xl hover:border-transparent group"
                          style={{ backgroundColor: "transparent" }}
                          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = social.color)}
                          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                       >
                          <social.icon size={20} />
                       </a>
                    ))}
                 </div>
              </div>
           </div>

           {/* Right: Contact Form */}
           <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 bg-bg-alt rounded-[60px] p-8 md:p-16 relative overflow-hidden"
           >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-4">Full Name</label>
                       <input 
                          {...register("name")}
                          placeholder="Your identity..."
                          className="w-full bg-white border border-gray-100 rounded-full py-4 px-8 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold"
                       />
                       {errors.name && <p className="text-[10px] text-red-500 font-bold ml-4">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-4">Email Address</label>
                       <input 
                          {...register("email")}
                          placeholder="Contact channel..."
                          className="w-full bg-white border border-gray-100 rounded-full py-4 px-8 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold"
                       />
                       {errors.email && <p className="text-[10px] text-red-500 font-bold ml-4">{errors.email.message}</p>}
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-4">Mobile Number</label>
                       <input 
                          {...register("phone")}
                          placeholder="+91..."
                          className="w-full bg-white border border-gray-100 rounded-full py-4 px-8 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold"
                       />
                       {errors.phone && <p className="text-[10px] text-red-500 font-bold ml-4">{errors.phone.message}</p>}
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-4">Subject</label>
                       <input 
                          {...register("subject")}
                          placeholder="Purpose of reach..."
                          className="w-full bg-white border border-gray-100 rounded-full py-4 px-8 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold"
                       />
                       {errors.subject && <p className="text-[10px] text-red-500 font-bold ml-4">{errors.subject.message}</p>}
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-4">Message Architecture</label>
                    <textarea 
                       {...register("message")}
                       rows={5}
                       placeholder="Detail your request..."
                       className="w-full bg-white border border-gray-100 rounded-[32px] py-6 px-8 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold resize-none"
                    />
                    {errors.message && <p className="text-[10px] text-red-500 font-bold ml-4">{errors.message.message}</p>}
                 </div>

                 <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn-pill btn-orange-gradient w-full py-5 text-xl font-black italic shadow-2xl relative"
                 >
                    {isSubmitting ? "Transmitting..." : "Send Transmissions"}
                    {!isSubmitting && <FiSend className="ml-2" />}
                 </button>

                 {isSuccess && (
                    <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="p-6 bg-accent-emerald/10 border border-accent-emerald/20 rounded-[32px] flex items-center justify-center gap-4 text-accent-emerald font-black italic"
                    >
                       <FiCheckCircle size={24} />
                       Communication Established Successfully.
                    </motion.div>
                 )}
              </form>
           </motion.div>
        </div>

        {/* Map Placeholder */}
        <section className="bg-bg-card rounded-[60px] h-[500px] overflow-hidden relative border border-gray-100 shadow-2xl">
           <div className="absolute inset-0 flex items-center justify-center text-center p-12 space-y-6">
              <div className="space-y-4">
                 <FiMapPin className="text-8xl text-primary/10 mx-auto" />
                 <h3 className="text-3xl font-black italic tracking-tight">Gandhinagar HQ</h3>
                 <p className="text-text-secondary text-sm font-bold">Kudasan, Gandhinagar, Gujarat - 382421</p>
                 <a 
                    href="https://www.google.com/maps/search/The+Landmark+Kudasan+Gandhinagar" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-pill border-2 border-primary text-primary hover:bg-primary/5 py-3 px-8 text-sm"
                 >
                    Launch Global Pin
                 </a>
              </div>
           </div>
           {/* Mock Map Background Overlay */}
           <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/5 pointer-events-none" />
        </section>

      </div>
    </div>
  );
}
