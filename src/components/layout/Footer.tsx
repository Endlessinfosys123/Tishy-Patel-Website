import React from "react";
import Link from "next/link";
import { 
  FiLinkedin, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin, FiGlobe 
} from "react-icons/fi";

const socialLinks = [
  { name: "LinkedIn", href: "https://in.linkedin.com/in/tishypatelofficial", icon: FiLinkedin, color: "#0077B5" },
  { name: "Instagram", href: "https://www.instagram.com/tishypatel3112", icon: FiInstagram, color: "#E4405F" },
  { name: "Website", href: "https://quantifyre.vercel.app/", icon: FiGlobe, color: "#D4AF37" },
];

export const Footer = () => {
  return (
    <footer className="bg-bg-alt pt-20 pb-10 border-t border-gray-100 mt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                TP
             </div>
             <span className="font-heading font-bold text-xl tracking-tight">
                Tishy Patel
             </span>
          </Link>
          <p className="text-text-secondary leading-relaxed">
            Leading the charge in AI innovation and digital transformation. 
            Building the brands of tomorrow, today.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center transition-all hover:scale-110 hover:-translate-y-1 hover:border-primary group"
                style={{ color: "var(--color-text-secondary)" }}
              >
                <social.icon className="group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link href="/about" className="text-text-secondary hover:text-primary transition-colors">My Story</Link></li>
            <li><Link href="/vision" className="text-text-secondary hover:text-primary transition-colors">Vision & Mission</Link></li>
            <li><Link href="/achievements" className="text-text-secondary hover:text-primary transition-colors">Achievements</Link></li>
            <li><Link href="/blogs" className="text-text-secondary hover:text-primary transition-colors">Read Articles</Link></li>
          </ul>
        </div>

        {/* Global Ventures */}
        <div>
           <h4 className="font-heading font-bold text-lg mb-6">Ventures</h4>
           <ul className="space-y-4">
              <li><Link href="/" className="text-text-secondary hover:text-primary transition-colors">QUANTIFYRE LLP</Link></li>
              <li><Link href="/" className="text-text-secondary hover:text-primary transition-colors">ENDLESSINFOSYS</Link></li>
              <li><Link href="/goals" className="text-text-secondary hover:text-primary transition-colors">Roadmap 2024</Link></li>
              <li><Link href="/future" className="text-text-secondary hover:text-primary transition-colors">Future Projects</Link></li>
           </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
           <h4 className="font-heading font-bold text-lg mb-6">Direct Channel</h4>
           <div className="space-y-4">
              <a href="mailto:Info.endlessinfosys@gmail.com" className="flex items-center gap-3 text-text-secondary hover:text-primary transition-colors">
                 <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"><FiMail size={16} /></div>
                 <span className="text-sm">Info.endlessinfosys@gmail.com</span>
              </a>
              <a href="tel:+916356195625" className="flex items-center gap-3 text-text-secondary hover:text-primary transition-colors">
                 <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary"><FiPhone size={16} /></div>
                 <span className="text-sm">+91 63561 95625</span>
              </a>
              <div className="flex items-center gap-3 text-text-secondary">
                 <div className="w-8 h-8 rounded-full bg-accent-emerald/10 flex items-center justify-center text-accent-emerald"><FiMapPin size={16} /></div>
                 <span className="text-sm">Gandhinagar, Gujarat</span>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-20 pt-8 border-t border-gray-100 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
         <div className="text-sm text-text-secondary text-center md:text-left">
            <p className="font-bold text-text-primary mb-1">Corporate Details:</p>
            <p>LLPIN: ACG-0636 | ROC Ahmedabad | Incorporated: 14 March 2024</p>
         </div>
         <p className="text-sm text-text-secondary text-center">
            © 2024 Tishy Patel. All Rights Reserved.
         </p>
      </div>

      {/* Decorative Blob */}
      <div className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] rounded-full bg-primary/5 blur-[80px] -z-0" />
    </footer>
  );
};
