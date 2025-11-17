"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollBasedAnimation from "../ScrollBasedAnimation";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";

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
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Horizontal scroll for desktop
  useEffect(() => {
    if (isMobile) return;

    const container = cardContainerRef.current;
    if (!container) return;

    const cardWidth = container.querySelector(".project-card")?.offsetWidth;
    if (!cardWidth) return;

    const totalCards = PROJECTS.length;
    const scrollWidth = cardWidth * totalCards + 160 * (totalCards - 1);

    const ctx = gsap.context(() => {
      gsap.to(container, {
        x: () => `-${scrollWidth - window.innerWidth * 0.5}`,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <div ref={triggerRef} className="relative bg-black/80">
      <section
        ref={sectionRef}
        id="projects"
        className="relative w-full flex flex-col lg:flex-row lg:h-screen overflow-hidden"
      >
        {/* Left Side */}
        <div className="sticky top-0 lg:w-1/3 p-8 lg:p-16 flex flex-col justify-center z-20 bg-black/70 backdrop-blur-sm">
          <ScrollBasedAnimation direction="up" offset={40} delay={0}>
            <h2
              className="text-[4rem] lg:text-[5rem] font-black uppercase tracking-tight text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
            >
              FEATURED
            </h2>
          </ScrollBasedAnimation>
          <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
            <h3
              className="text-[5rem] lg:text-[7rem] font-black uppercase tracking-tighter text-transparent"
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
            <p className="mt-6 text-lg lg:text-xl text-white/70 leading-relaxed">
              Scroll horizontally to explore my selected projects, highlighting technical expertise and creative execution.
            </p>
          </ScrollBasedAnimation>
          <ScrollBasedAnimation direction="up" offset={30} delay={0.3}>
            <button className="mt-8 px-8 py-4 bg-white text-black font-bold uppercase hover:bg-pink-600 hover:text-white transition-all duration-300 self-start"
            style={
                { clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",}
              }>
              ALL PROJECTS →
            </button>
          </ScrollBasedAnimation>
        </div>

        {/* Right Side */}
        <div
          ref={cardContainerRef}
          className={`flex lg:flex-row flex-col items-start lg:items-center h-full py-8 px-8 lg:px-16 space-y-8 lg:space-y-0 lg:space-x-40`}
        >
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="project-card flex-shrink-0 w-full lg:w-[500px] h-[450px] relative overflow-hidden bg-gray-400/10 p-8"
              style={
                { clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",}
              }
             
            >
              <span className={`text-xs uppercase tracking-wider px-3 py-1 bg-white/10 ${project.accent}`}>
                {project.category}
              </span>
              <h4 className="text-2xl lg:text-4xl font-bold mt-2">{project.title}</h4>
              <p className="text-white/70 leading-relaxed mt-2 text-sm lg:text-lg">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-xs px-3 py-1 bg-white/10 border border-white/20"
                  style={
                { clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",}
              }>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-4 right-4 text-[5rem] lg:text-[12rem] font-black text-white/5 pointer-events-none">
                0{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
