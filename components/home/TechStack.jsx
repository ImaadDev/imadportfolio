"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaReact, FaJsSquare, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiPostgresql, SiGraphql } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";

const TECH_ITEMS = [
  { name: "React", icon: <FaReact size={48} />, color: "text-blue-400" },
  { name: "Next.js", icon: <SiNextdotjs size={48} />, color: "text-white" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={48} />, color: "text-cyan-400" },
  { name: "JavaScript", icon: <FaJsSquare size={48} />, color: "text-yellow-400" },
  { name: "TypeScript", icon: <SiTypescript size={48} />, color: "text-blue-500" },
  { name: "Node.js", icon: <FaNodeJs size={48} />, color: "text-green-400" },
  { name: "MongoDB", icon: <SiMongodb size={48} />, color: "text-green-500" },
  { name: "PostgreSQL", icon: <SiPostgresql size={48} />, color: "text-blue-600" },
  { name: "GraphQL", icon: <SiGraphql size={48} />, color: "text-pink-600" },
  { name: "HTML5", icon: <FaHtml5 size={48} />, color: "text-orange-500" },
  { name: "CSS3", icon: <FaCss3Alt size={48} />, color: "text-blue-500" },
  { name: "Git", icon: <FaGitAlt size={48} />, color: "text-orange-600" },
];

export default function TechStack() {
  const scrollContainerRef = useRef(null);
  const marqueeTl = useRef(null);
  const scrollWrapperRef = useRef(null); // Ref for the wrapper containing the content

  // Double the array for the seamless loop
  const LOOP_ITEMS = [...TECH_ITEMS, ...TECH_ITEMS];

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // --- 1. Calculate the precise loop distance ---
    // Use the width of the first set of items (TECH_ITEMS.length)
    const originalItemCount = TECH_ITEMS.length;
    let loopDistance = 0;

    // Calculate the total width of the first set of elements
    for (let i = 0; i < originalItemCount; i++) {
        const item = container.children[i];
        if (item) {
            // Include margin/spacing in the calculation
            const style = window.getComputedStyle(item);
            const marginRight = parseFloat(style.marginRight || 0);
            loopDistance += item.offsetWidth + marginRight;
        }
    }
    
    // Fallback: If calculation fails, use the old method
    if (loopDistance === 0) {
        loopDistance = container.scrollWidth / 2;
    }


    // --- 2. GSAP Timeline for Seamless Marquee ---
    marqueeTl.current = gsap.timeline({ repeat: -1, paused: true })
      .fromTo(container,
        { x: 0 },
        {
          x: -loopDistance, // Move exactly the width of the first set of items
          duration: 30,
          ease: "none",
          onComplete: () => {
             // Optional: Snap back to start instantly for a guaranteed gapless loop
             gsap.set(container, { x: 0 });
          }
        }
      );

    // --- 3. ScrollTrigger to activate animation when visible ---
    const trigger = scrollWrapperRef.current;
    if (trigger) {
      ScrollTrigger.create({
        trigger: trigger,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => {
          isActive ? marqueeTl.current.play() : marqueeTl.current.pause();
        },
      });
    }

    // --- 4. Pause on hover ---
    container.addEventListener("mouseenter", () => marqueeTl.current.pause());
    container.addEventListener("mouseleave", () => marqueeTl.current.play());

    return () => {
      marqueeTl.current?.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
      container?.removeEventListener("mouseenter", () => marqueeTl.current?.pause());
      container?.removeEventListener("mouseleave", () => marqueeTl.current?.play());
    };
  }, []); // Run once on mount

  return (
    <section id="tech" className="relative py-24 bg-black/30 text-white overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-blue-950/20 -z-10" />

      {/* Title */}
      <div className="text-center mb-16 px-6">
        <h2
          className="text-[10vw] lg:text-[6rem] font-black uppercase tracking-tight text-transparent"
          style={{ WebkitTextStroke: "1px rgba(227, 100, 234, 0.74)" }}
        >
          TECH STACK
        </h2>
        <p className="text-white/60 mt-4 text-lg lg:text-xl max-w-2xl mx-auto font-light">
          Tools and technologies I use to bring ideas to life.
        </p>
      </div>

      {/* Infinite Scroll Wrapper */}
      <div ref={scrollWrapperRef} className="relative w-full overflow-hidden py-8">
        <div
          ref={scrollContainerRef}
          // Use flex-nowrap to keep all elements on one line
          // Set a consistent margin for accurate GSAP calculation
          className="flex flex-row flex-nowrap space-x-12 lg:space-x-20 px-4 lg:px-16" 
          style={{ width: "fit-content" }}
        >
          {LOOP_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className={`flex-shrink-0 w-[160px] lg:w-[200px] h-[160px] lg:h-[180px] relative overflow-hidden bg-gray-600/20 flex flex-col items-center justify-center p-4 cursor-pointer
                          transition-transform duration-300 hover:scale-[1.03] group`}
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)", // Sharper shadow/border
              }}
            >
              <div className={`text-5xl lg:text-4xl ${item.color} mb-3 transition-colors duration-300 group-hover:brightness-125`}>
                {item.icon}
              </div>
              <span className="text-white text-base lg:text-lg font-semibold uppercase tracking-wider">
                {item.name}
              </span>
              {/* Subtle background glow enhancement */}
              <div className="absolute inset-0 z-0 opacity-15 transition-opacity duration-500 group-hover:opacity-25" 
                   style={{
                     background: `radial-gradient(circle at 50% 120%, ${item.color.replace('text-', '#').replace('400', '500')} 0%, transparent 70%)`
                   }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}