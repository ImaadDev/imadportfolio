"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollBasedAnimation from "../ScrollBasedAnimation";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";
const MOBILE_BREAKPOINT = 1024; // Use lg breakpoint for desktop features

const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Modern shopping experience with seamless checkout and real-time inventory.",
    tech: ["Next.js", "Stripe", "Tailwind", "MongoDB"],
    accent: "text-pink-400",
  },
  {
    id: 2,
    title: "Portfolio Animation",
    category: "Creative Dev",
    description: "Interactive 3D portfolio with complex GSAP animations and WebGL effects.",
    tech: ["React", "GSAP", "Three.js", "WebGL"],
    accent: "text-cyan-400",
  },
  {
    id: 3,
    title: "SaaS Dashboard",
    category: "UI/UX Design",
    description: "Analytics platform with real-time data visualization and predictive modeling.",
    tech: ["React", "D3.js", "Node.js", "TypeScript"],
    accent: "text-emerald-400",
  },
  {
    id: 4,
    title: "Mobile Banking App",
    category: "Mobile Development",
    description: "Secure and intuitive financial management using biometric authentication.",
    tech: ["React Native", "Firebase", "Stripe", "Redux"],
    accent: "text-purple-400",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const cardContainerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile/tablet
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Horizontal scroll for desktop (OPTIMIZED)
  useEffect(() => {
    if (isMobile) return;

    const container = cardContainerRef.current;
    if (!container) return;

    // Must rely on the actual dimensions of the cards in the DOM
    const firstCard = container.querySelector(".project-card");
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const cardGap = 160; 
    
    const totalCards = PROJECTS.length;
    
    // Calculate the total width of all cards + gaps
    const totalContentWidth = (cardWidth * totalCards) + (cardGap * (totalCards - 1));
    
    // Calculate how far to scroll (total width minus the viewable area, which is 50% of the screen width)
    const scrollAmount = totalContentWidth - (window.innerWidth * 0.5); 
    
    // 🔥 OPTIMIZATION: Use a smaller multiplier (1.2 instead of 1.5) for a shorter vertical runway.
    const SCROLL_MULTIPLIER = 1.2; 
    const scrollLength = totalContentWidth * SCROLL_MULTIPLIER;

    const ctx = gsap.context(() => {
      gsap.to(container, {
        x: () => `-${scrollAmount}`,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${scrollLength}`, 
          pin: true,
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  // If it's desktop, use the original structure for GSAP to work.
  if (!isMobile) {
    return (
      // 🔥 OPTIMIZATION: Removed min-h-[300vh] to let ScrollTrigger dynamically create the minimal necessary height.
      <div ref={triggerRef} className="pin-spacer-wrapper relative bg-black/50"> 
        {/* Pinned Section */}
        <section
          ref={sectionRef}
          id="projects"
          className="relative h-screen w-full flex items-center justify-start overflow-hidden bg-black/50 text-white"
        >
          <div className="flex w-full h-full">
            
            {/* --- Left Side: Fixed Description/Details --- */}
            <div className=" sticky top-0 left-0 w-1/3 p-16 flex flex-col justify-center h-full z-20 bg-black/70 backdrop-blur-sm">
              <ScrollBasedAnimation direction="up" offset={40} delay={0}>
                  <h2
                      className="text-[5rem] font-black leading-none uppercase tracking-tight text-transparent"
                      style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
                  >
                      FEATURED
                  </h2>
              </ScrollBasedAnimation>
              <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
                  <h3
                      className="text-[7rem] font-black leading-none uppercase tracking-tighter text-transparent"
                      style={{
                          background: `linear-gradient(135deg, #ffffff 0%, ${ACCENT_PINK} 100%)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                      }}
                  >
                      WORK
                  </h3>
              </ScrollBasedAnimation>
              <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
                <p className="mt-6 text-xl text-white/70 font-light leading-relaxed">
                  Scroll horizontally to explore my selected projects, highlighting technical expertise and creative execution.
                </p>
              </ScrollBasedAnimation>
              <ScrollBasedAnimation direction="up" offset={30} delay={0.3}>
                  <button
                      className="mt-8 px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-pink-600 hover:text-white transition-all duration-300 transform self-start"
                      style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
                  >
                      ALL PROJECTS →
                  </button>
              </ScrollBasedAnimation>
            </div>
            
            {/* --- Right Side: Scrollable Horizontal Cards (Desktop) --- */}
            <div 
              ref={cardContainerRef} 
              className="flex flex-row items-center h-full py-8 px-16 z-10 space-x-40"
            >
              {PROJECTS.map((project, idx) => (
                <div 
                  key={project.id} 
                  className={`project-card flex-shrink-0 w-[500px] h-[450px] relative overflow-hidden bg-gray-400/10 p-8`}
                  style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
                >
                  <div className="space-y-4">
                      <span className={`text-xs uppercase tracking-wider px-3 py-1 bg-white/10 ${project.accent}`}>
                          {project.category}
                      </span>
                      <h4 className="text-4xl font-bold">{project.title}</h4>
                      <p className="text-white/70 leading-relaxed text-lg">
                          {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-4">
                          {project.tech.map((tech) => (
                              <span 
                                  key={tech} 
                                  className="text-sm px-4 py-1 bg-white/10 border border-white/20"
                                  style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
                              >
                                  {tech}
                              </span>
                          ))}
                      </div>
                      <div className="absolute bottom-8 right-8 text-[12rem] font-black text-white/5 pointer-events-none">
                          0{idx + 1}
                      </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // --- Mobile Rendering (Sticky Header + Vertical Card Scroll) ---
  return (
    <div id="projects" className="relative bg-black/80 min-h-screen text-white">
      {/* 1. Header/Description Area - Fixed/Sticky */}
      <div 
        className="sticky top-0 w-full p-8 flex flex-col justify-center z-20 bg-black/70 backdrop-blur-sm"
      >
        <ScrollBasedAnimation direction="up" offset={40} delay={0}>
          <h2
            className="text-[4rem] font-black uppercase tracking-tight text-transparent"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
          >
            FEATURED
          </h2>
        </ScrollBasedAnimation>
        <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
          <h3
            className="text-[5rem] font-black uppercase tracking-tighter text-transparent"
            style={{
              background: `linear-gradient(135deg, #ffffff 0%, ${ACCENT_PINK} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            WORK
          </h3>
        </ScrollBasedAnimation>
        <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
          <p className="mt-4 text-lg text-white/70 leading-relaxed">
            Scroll down to explore my selected projects, highlighting technical expertise and creative execution.
          </p>
        </ScrollBasedAnimation>
        <ScrollBasedAnimation direction="up" offset={30} delay={0.3}>
          <button className="mt-6 px-6 py-3 bg-white text-black font-bold uppercase hover:bg-pink-600 hover:text-white transition-all duration-300 self-start text-sm"
          style={
              { clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",}
            }>
            ALL PROJECTS →
          </button>
        </ScrollBasedAnimation>
      </div>

      {/* 2. Project Cards Area - Vertical Scroll */}
      <div 
        ref={cardContainerRef} 
        className="flex flex-col items-center p-8 space-y-12 z-10" // Vertical space-y for mobile cards
      >
        {PROJECTS.map((project, idx) => (
          <ScrollBasedAnimation direction="up" offset={40} delay={0.1 * idx} key={project.id} className="w-full">
            <div 
              className={`project-card w-full h-[400px] relative overflow-hidden bg-gray-400/10 p-6 shadow-xl`}
              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
            >
              <div className="space-y-3">
                  <span className={`text-xs uppercase tracking-wider px-3 py-1 bg-white/10 ${project.accent}`}>
                      {project.category}
                  </span>
                  <h4 className="text-2xl font-bold">{project.title}</h4>
                  <p className="text-white/70 leading-relaxed text-base">
                      {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                      {project.tech.map((tech) => (
                          <span 
                              key={tech} 
                              className="text-xs px-3 py-1 bg-white/10 border border-white/20"
                              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
                          >
                              {tech}
                          </span>
                      ))}
                  </div>
                  <div className="absolute bottom-4 right-4 text-[5rem] font-black text-white/5 pointer-events-none">
                      0{idx + 1}
                  </div>
              </div>
            </div>
          </ScrollBasedAnimation>
        ))}
      </div>
    </div>
  );
}