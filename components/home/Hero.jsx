"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const ACCENT = "#ec4899";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-black/70 text-white p-12 overflow-hidden"
    >
      {/* Simple Light Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-7xl mx-auto space-y-6">

        {/* TOP TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[3rem] sm:text-[5rem] lg:text-[7rem] font-black uppercase tracking-tight"
          style={{
            WebkitTextStroke: "1px rgba(236,72,153,0.5)",
            color: "transparent",
          }}
        >
          TAKE CREATIVITY
        </motion.h1>

        {/* MAIN NAME */}
        <motion.h1
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-[6rem] lg:text-[10rem] font-black uppercase tracking-tighter"
          style={{
            background: `linear-gradient(135deg, #fff 0%, ${ACCENT} 50%, #a855f7 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          IMAD KHAN
        </motion.h1>

        {/* BOTTOM TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[3rem] sm:text-[5rem] lg:text-[7rem] font-black uppercase tracking-tight"
          style={{
            WebkitTextStroke: "1px rgba(236,72,153,0.5)",
            color: "transparent",
          }}
        >
          BEYOND
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg lg:text-2xl text-white/70"
        >
          Full Stack Web Developer <span className="text-pink-500">×</span> Designer
        </motion.p>

        {/* SOCIALS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex justify-center gap-6 mt-10"
        >
          {[Github, Linkedin, Mail].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 hover:border-pink-500 transition-all"
            >
              <Icon className="w-5 h-5 text-white/60 hover:text-pink-500 transition-all" />
            </a>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-12 px-10 py-4 bg-white text-black font-bold uppercase tracking-wide hover:bg-pink-500 hover:text-white transition-all"
          style={
                { clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",}
              }
        >
          Explore My Work
        </motion.button>
      </div>

      {/* SIDE BADGE */}
      <div className="fixed top-1/2 left-0 -translate-y-1/2 hidden lg:block px-4 py-6 text-[10px] tracking-[0.3em] bg-white/5 border border-white/10 -rotate-90 text-white/60 uppercase">
        Based in Saudi Arabia
      </div>
    </section>
  );
}
