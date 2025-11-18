"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollBasedAnimation from "../ScrollBasedAnimation";
import { Briefcase, MapPin, Calendar, Clock, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";
const MOBILE_BREAKPOINT = 1024; // Use lg breakpoint

const EXPERIENCES = [
  {
    id: 1,
    role: "Senior Full Stack Developer",
    company: "TechCorp Innovation Labs",
    period: "2023 - Present",
    duration: "1.5 years",
    location: "Remote, USA",
    description: "Leading development of enterprise-scale applications with modern architecture. Spearheaded migration to microservices, improving scalability and performance.",
    highlights: ["Optimized application performance by 60%", "Mentored team of 5 junior developers"],
    tech: ["Next.js", "TypeScript", "AWS", "PostgreSQL", "Redis"],
  },
  {
    id: 2,
    role: "Creative Frontend Developer",
    company: "PixelPerfect Studios",
    period: "2021 - 2023",
    duration: "2 years",
    location: "New York, USA",
    description: "Specialized in creating award-winning interactive web experiences. Collaborated with designers to build visually stunning and highly performant applications.",
    highlights: ["Won Best Interactive Website Award 2022", "Delivered 20+ premium client projects"],
    tech: ["React", "GSAP", "Three.js", "WebGL", "Canvas API"],
  },
  {
    id: 3,
    role: "UI/UX Designer & Developer",
    company: "DesignFlow Agency",
    period: "2020 - 2021",
    duration: "1 year",
    location: "San Francisco, USA",
    description: "Bridged design and development creating seamless user experiences. Built comprehensive design systems used across multiple products.",
    highlights: ["Designed 15+ SaaS product interfaces", "Improved conversion rates by 40%"],
    tech: ["Figma", "React", "Tailwind CSS", "Storybook"],
  },
  {
    id: 4,
    role: "Junior Web Developer",
    company: "StartupHub Ventures",
    period: "2019 - 2020",
    duration: "1 year",
    location: "India",
    description: "Began professional journey building responsive websites for startups. Learned modern development practices in fast-paced environment.",
    highlights: ["Built 30+ responsive websites", "Mastered modern JavaScript ecosystem"],
    tech: ["HTML", "CSS", "JavaScript", "React", "WordPress"],
  },
];

export default function Experience() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeExp, setActiveExp] = useState(EXPERIENCES[0]);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile/tablet
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);


  // --- GSAP and ScrollTrigger Logic (Conditional) ---
  useEffect(() => {
    // Revert context on resize/unmount to prevent issues
    let ctx;
    
    // Only apply complex pinning/parallax on Desktop
    if (!isMobile) {
        ctx = gsap.context(() => {
            
            // 1. Animate the central timeline line
            gsap.to(".timeline-progress", {
                height: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 25%", 
                    end: "bottom 75%",
                    scrub: 0.5,
                },
            });

            // 2. Animate and track each card and side element
            cardRefs.current.forEach((item, index) => {
                const sideElement = item.querySelector('.side-element');

                // Animation (fade up and subtle horizontal shift)
                gsap.fromTo(
                    item.querySelector('.experience-card'),
                    { opacity: 0, y: 50, x: index % 2 === 0 ? -20 : 20 },
                    {
                        opacity: 1,
                        y: 0,
                        x: 0,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 80%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
                
                // Side element animation (subtle parallax/fade)
                 gsap.fromTo(
                    sideElement,
                    { opacity: 0.5, scale: 0.95 },
                    {
                        opacity: 1,
                        scale: 1,
                        scrollTrigger: {
                            trigger: item,
                            start: "top 60%",
                            scrub: 1,
                            toggleActions: "play reverse play reverse",
                        }
                    }
                );

                // ScrollTrigger to update the active experience (for the sticky box)
                ScrollTrigger.create({
                    trigger: item,
                    start: "top 30%", 
                    end: "bottom 30%", 
                    onEnter: () => setActiveExp(EXPERIENCES[index]),
                    onEnterBack: () => setActiveExp(EXPERIENCES[index]),
                });
            });

            // 3. Pin the detail box wrapper
            ScrollTrigger.create({
                trigger: triggerRef.current,
                start: "top top",
                endTrigger: containerRef.current,
                end: "bottom bottom",
                pin: true,
                pinSpacing: false,
                refreshPriority: -1, 
            });

        }, containerRef);
    } else {
        // Mobile Logic: Animate left-aligned line progress
        ctx = gsap.context(() => {
            gsap.to(".mobile-timeline-progress", {
                height: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 25%", 
                    end: "bottom 75%",
                    scrub: 0.5,
                },
            });
             // Mobile: Animate each card into view
            cardRefs.current.forEach((item) => {
                gsap.fromTo(
                    item.querySelector('.experience-card'),
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            });
        }, containerRef);
    }

    return () => {
        if(ctx) ctx.revert();
    };
  }, [isMobile]);

  // --- Experience Card Component (Refactored to handle mobile alignment) ---
  const ExperienceCard = ({ exp, index, isMobile }) => {
    const isEven = index % 2 === 0;
    
    // Mobile specific styles
    const mobileStyles = isMobile ? 'w-full ml-6' : '';
    const desktopStyles = isMobile ? '' : `lg:w-[45%] ${isEven ? 'lg:mr-auto lg:pr-16 text-left' : 'lg:ml-auto lg:pl-16 text-left'}`;

    return (
      <div 
        className={`experience-card relative bg-gray-600/20 p-6 lg:p-8 shadow-xl transition-all duration-300 transform z-10 
            ${mobileStyles} ${desktopStyles}
        `}
        style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)", border: "1px solid rgba(255, 255, 255, 0.1)" }}
      >
        <div className="space-y-4">
          
          {/* Role & Company Header */}
          <div className="mb-3">
            <h3 className="text-xl lg:text-3xl font-bold text-white mb-1">
              {exp.role}
            </h3>
            <div className="flex items-center gap-2 text-pink-500">
              <Briefcase className="w-4 h-4" />
              <span className="text-base text-white/80 font-medium">{exp.company}</span>
            </div>
            {/* Mobile: Period/Location Detail */}
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-white/60">
                <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-white/40" />
                    <span>{exp.location}</span>
                </div>
                <div className="flex items-center gap-1 text-pink-500">
                    <Clock className="w-4 h-4" />
                    <span>{exp.duration}</span>
                </div>
            </div>
          </div>
          
          {/* Description */}
          <p className="text-white/70 leading-relaxed text-sm lg:text-base mb-4">
            {exp.description}
          </p>
          
          {/* Highlights */}
          <ul className="list-disc list-inside text-white/60 space-y-1 text-sm pt-2 border-t border-white/10">
            {exp.highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-pink-500 text-lg leading-none mt-[-0.25rem] mr-1">•</span>
                {highlight}
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
            {exp.tech.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 bg-pink-500/10 text-pink-300 border border-pink-500/30 font-medium rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };
  // --- End Experience Card Component ---


  // --- RENDER LOGIC ---

  const renderTimeline = () => {
    // --- Mobile Timeline (Single Column, Left-Aligned) ---
    if (isMobile) {
        return (
            <div className="relative max-w-6xl mx-auto">
                {/* --- Mobile Central Timeline Line (Left-aligned) --- */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px]">
                    <div className="w-full h-full bg-white/10" />
                    <div className="mobile-timeline-progress absolute top-0 left-0 w-full h-0 bg-gradient-to-b from-pink-500 to-purple-500" />
                </div>
                
                {/* --- Experience Cards Wrapper (Mobile) --- */}
                <div className="space-y-12 pt-10">
                    {EXPERIENCES.map((exp, index) => (
                        <div
                            key={exp.id}
                            ref={el => cardRefs.current[index] = el}
                            className={`flex relative w-full justify-start h-auto`}
                        >
                            {/* Timeline Dot (Stays on top, left aligned) */}
                            <div className="absolute left-0 top-0 -translate-x-1/2 w-5 h-5 bg-pink-500 border-4 border-black z-30 rounded-full shadow-lg" />
                            
                            {/* Card Content (Offset to the right) */}
                            <ExperienceCard exp={exp} index={index} isMobile={true} />
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    // --- Desktop Timeline (Two Column, Centered) ---
    return (
        <div className="relative max-w-6xl mx-auto">
            
            {/* --- Unique Sticky Detail Box (Desktop Only) --- */}
            <div ref={triggerRef} className="absolute top-0 w-full h-[50px] pointer-events-none">
                <div className="sticky top-0 left-0 w-full flex justify-center z-30 translate-y-[-100%]">
                    <div 
                        className="bg-pink-500 text-black py-3 px-10 text-xl font-bold uppercase tracking-widest shadow-2xl rounded-sm"
                        style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
                    >
                        {activeExp.period} | {activeExp.role}
                    </div>
                </div>
            </div>

            {/* --- Central Timeline Line --- */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2">
                <div className="w-full h-full bg-white/10" />
                <div className="timeline-progress absolute top-0 left-0 w-full h-0 bg-gradient-to-b from-pink-500 to-purple-500" />
            </div>


            {/* --- Experience Cards Wrapper (Desktop) --- */}
            <div className="space-y-32 pt-52">
                {EXPERIENCES.map((exp, index) => {
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={exp.id}
                            ref={el => cardRefs.current[index] = el}
                            className={`flex relative w-full ${isEven ? 'justify-start' : 'justify-end'} h-auto min-h-[300px]`}
                        >
                            {/* --- Anchor Line --- */}
                            <div className={`absolute top-0 w-1/2 h-full z-10`}>
                                <div className={`absolute top-2 w-full h-[1px] bg-white/10 ${isEven ? 'left-full -translate-x-full' : 'right-full translate-x-full'}`} />
                            </div>

                            {/* --- Side Element (Parallax) --- */}
                            <div className={`side-element absolute top-1/2 transform -translate-y-1/2 z-0 ${isEven ? 'right-[50%] translate-x-40' : 'left-[50%] -translate-x-40'}`}>
                                <div className="relative pointer-events-none">
                                    {/* Rotating Ring Accent */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-pink-500/20 rounded-full animate-spin-slow" />
                                    
                                    {/* Large Number */}
                                    <div className="text-[14rem] font-black leading-none text-white/5 opacity-70">
                                        0{index + 1}
                                    </div>
                                    
                                    {/* Company Name Accent */}
                                    <div 
                                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-extrabold uppercase tracking-[0.3em] text-pink-500/30 whitespace-nowrap ${isEven ? 'rotate-[-90deg]' : 'rotate-90'}`}
                                    >
                                        {exp.company.replace(/ /g, '-')}
                                    </div>
                                </div>
                            </div>
                            
                            {/* Timeline Dot */}
                            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-5 h-5 bg-pink-500 border-4 border-black z-30 rounded-full shadow-lg" />
                            
                            {/* Card Content */}
                            <ExperienceCard exp={exp} index={index} isMobile={false} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
  };

  // --- Main Component Structure ---
  return (
    <section
      ref={containerRef}
      id="experience"
      // Added min-h-[150vh] for mobile to ensure enough scroll space for the simple timeline
      className={`relative ${isMobile ? 'min-h-[150vh] py-16' : 'min-h-[300vh] py-32'} flex justify-center px-6 overflow-hidden bg-black/80 text-white`}
    >
    

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* --- Header Section (Non-scrolling part) --- */}
        <div className="text-center mb-16 lg:mb-24">
          <ScrollBasedAnimation direction="up" offset={40} delay={0}>
            <h2 className={`text-[9vw] sm:text-[5rem] font-black leading-none uppercase tracking-tight text-transparent`} style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>
              PROFESSIONAL
            </h2>
          </ScrollBasedAnimation>

          <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
            <h3 className={`text-[12vw] sm:text-[7rem] font-black leading-none uppercase tracking-tighter mb-6`}>
              <span
                style={{
                  background: `linear-gradient(135deg, #ffffff 0%, ${ACCENT_PINK} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                EXPERIENCE
              </span>
            </h3>
          </ScrollBasedAnimation>

          <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
            <p className="text-lg lg:text-xl text-white/60 font-light max-w-2xl mx-auto">
              My professional journey through innovation, creativity, and continuous growth in the tech industry.
            </p>
          </ScrollBasedAnimation>
        </div>

        {/* --- Main Timeline Container (Conditional Render) --- */}
        {renderTimeline()}

        {/* Bottom Stats (Kept for completeness) */}
        <div className="mt-32 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center px-6 lg:px-0">
          <div>
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              5+
            </div>
            <div className="text-sm text-white/60 uppercase tracking-wider mt-2">Years Experience</div>
          </div>
          <div>
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              50+
            </div>
            <div className="text-sm text-white/60 uppercase tracking-wider mt-2">Projects Done</div>
          </div>
          <div>
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              15+
            </div>
            <div className="text-sm text-white/60 uppercase tracking-wider mt-2">Happy Clients</div>
          </div>
          <div>
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              5
            </div>
            <div className="text-sm text-white/60 uppercase tracking-wider mt-2">Awards Won</div>
          </div>
        </div>
      </div>
    </section>
  );
}