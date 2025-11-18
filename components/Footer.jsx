"use client";

import { Mail, Github, Linkedin, Code, Zap } from "lucide-react";
// Removed: import Link from "next/link"; // Replaced with standard <a> tags for compatibility

const ACCENT_PINK = "#ec4899";

const SOCIAL_LINKS = [
  { icon: Github, href: "https://github.com/yourusername", name: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yourprofile", name: "LinkedIn" },
  { icon: Mail, href: "mailto:your.email@example.com", name: "Email" },
];

export default function CreativeFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900/50 border-t-8 border-pink-500/20 py-20 lg:py-28 text-white overflow-hidden">
      
      {/* --- Exaggerated Background Accents --- */}
      <div className="absolute top-0 w-full h-1/2 bg-gradient-to-t from-gray-900/30 to-transparent -z-10" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-[100px] -z-10" />


      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
     

        {/* --- Middle Section: Identity & Social Links (Simplified Grid) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-white">
          
          {/* Logo/Identity & Final Quote (Spans 2 columns on large screens for dominance) */}
          <div className="md:col-span-1 lg:col-span-2">
            <a href="#top" className="flex items-center gap-3 text-3xl font-black uppercase tracking-widest text-pink-500 hover:text-white transition-colors"> {/* Replaced Link with <a> */}
              <Code className="w-7 h-7" /> IMAD.DEV
            </a>
            <p className="mt-6 text-xl text-white/90 font-medium border-l-4 border-pink-500/70 pl-4 max-w-lg">
              "Building the future, pixel by pixel, line by line."
            </p>
          </div>

          
          {/* Connect (Social Links) */}
          <div className='col-span-1'>
            <h3 className="text-lg font-extrabold mb-5 text-white uppercase tracking-widest border-b-2 border-white/20 pb-2">Connect</h3>
            <ul className="space-y-4">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-3 text-white/70 hover:text-pink-400 transition-colors text-base group"
                  >
                    <link.icon className="w-5 h-5 text-pink-500 group-hover:text-white transition-colors transform group-hover:scale-110" />
                    <span className="font-semibold">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- Bottom Section: Copyright & Attribution --- */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center text-sm text-white/40">
          <p className="order-2 lg:order-1 mt-4 lg:mt-0">
            &copy; {currentYear} Imad Khan. All Rights Reserved. Creative License P-45K.
          </p>
          <p className="order-1 lg:order-2 uppercase tracking-widest text-xs">
            Hand-Coded in Next.js & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}