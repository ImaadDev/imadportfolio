"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollBasedAnimation from "../ScrollBasedAnimation";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";

// Custom Hook for Mouse Parallax
const useParallax = (strength) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setMousePos({
          // Normalized coordinates (-0.5 to 0.5) * strength
          x: (e.clientX / window.innerWidth - 0.5) * strength, 
          y: (e.clientY / window.innerHeight - 0.5) * strength,
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [strength]);

  return mousePos;
};


export default function About() {
  const containerRef = useRef(null);
  // Use different strengths for a layered 3D feel
  const textParallax = useParallax(20); 
  const imageParallax = useParallax(15); 

  // GSAP Scroll Parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle scroll fade/parallax on the image container
      gsap.to(".about-image-inner", {
        y: 80, // Parallax move up slightly on scroll
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Text style incorporating mouse parallax (Lighter strength)
  const textStyle = useMemo(() => ({
    transform: `translate(${textParallax.x * 0.3}px, ${textParallax.y * 0.3}px)`,
    transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
  }), [textParallax]);

  // Image decorative element parallax (Higher strength)
  const decorativeParallaxStyle = useMemo(() => ({
    transform: `translate(${imageParallax.x * 0.5}px, ${imageParallax.y * 0.5}px)`,
    transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
  }), [imageParallax]);
  
  // Image inner translate (Medium strength)
  const imageInnerParallaxStyle = useMemo(() => ({
    transform: `scale(1.1) translate(${imageParallax.x * 0.2}px, ${imageParallax.y * 0.2}px)`,
    transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
  }), [imageParallax]);


  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 py-24 lg:py-32 overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--background)] via-[var(--background)] to-pink-950/20 -z-10" />

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* --- Text Content (Left Side) --- */}
        <div className="space-y-6">
          
          {/* Title - Stroked Text */}
          <ScrollBasedAnimation direction="up" offset={40} delay={0}>
            <h2
              className="text-[11vw] sm:text-[7vw] lg:text-[4rem] font-black leading-none uppercase tracking-tight" // Reduced font size slightly for balance
              style={{
                ...textStyle,
                WebkitTextStroke: "1px rgba(227, 100, 234, 0.74)", // Slightly stronger stroke
                color: "transparent",
              }}
            >
              WHO AM I
            </h2>
          </ScrollBasedAnimation>

          {/* Sub-Title - Gradient Text (Main Highlight) */}
          <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
            <h3
              className="text-[9vw] sm:text-[6vw] lg:text-[3.5rem] font-black leading-tight uppercase tracking-tighter" // Reduced font size slightly for balance
              style={{
                ...textStyle,
                background: `linear-gradient(135deg, #ffffff 30%, ${ACCENT_PINK} 100%)`, // Higher white contrast
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              IMAD KHAN
            </h3>
          </ScrollBasedAnimation>

          {/* Bio Paragraphs */}
          <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
            <div className="space-y-6 text-[var(--foreground)]/80 text-lg lg:text-xl font-light leading-relaxed pt-4"> {/* Slightly brighter text (white/80) */}
              <p>
                I'm a **Creative Developer** specializing in building highly interactive and **performant web applications**. My passion lies in blending cutting-edge technology with intuitive design.
              </p>
              <p>
                With over **3 years of experience**, I focus heavily on modern front-end architectures like Next.js, advanced animations using GSAP, and state-of-the-art UI/UX principles.
              </p>
              <p>
                I thrive on transforming complex ideas into seamless digital experiences. Let's build something truly <span className="text-pink-400 font-medium">amazing</span> together 🚀
              </p>
            </div>
          </ScrollBasedAnimation>

          {/* CTA Button */}
          <ScrollBasedAnimation direction="up" offset={30} delay={0.3}>
            <button
              className="mt-8 px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-pink-600 hover:text-white transition-all duration-300 transform hover:scale-[1.02]" // Added hover scale for subtle punch
              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
            >
              Download Resume
            </button>
          </ScrollBasedAnimation>
        </div>

        {/* --- Image Container (Right Side) --- */}
        <ScrollBasedAnimation direction="up" offset={40} delay={0.2}>
          <div className="relative h-[60vh] lg:h-[90vh] w-full"> {/* Reduced height slightly for tighter look */}
            <div
              className="about-image-inner relative w-full h-full overflow-hidden shadow-2xl shadow-pink-500/15"
              style={{
                // Unique aggressive clip-path for image border
                clipPath: "polygon(0 0, 100% 0, 100% 95%, 0 100%)",
              }}
            >
              <img
                src="/imad.jpeg"
                alt="Imad Khan - Creative Developer"
                className="w-full h-full object-cover"
                // 🎨 Key Change: Applied subtle filter for modern color grading
                style={{
                  ...imageInnerParallaxStyle,
                  filter: 'grayscale(50%) contrast(110%) hue-rotate(340deg) brightness(1.1)', // Subtle pink/cool tone
                }}
              />
              
              {/* Gradient Overlay for Mood */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/70 via-transparent to-transparent" /> {/* Slightly darker overlay */}
            </div>

            {/* Decorative Element with Parallax */}
            <div
              className="absolute -bottom-2 -right-2 w-24 h-24 border-2 border-pink-500/30 -z-10 rounded-full blur-[1px]" // Smaller, less blurred
              style={decorativeParallaxStyle}
            />
          </div>
        </ScrollBasedAnimation>
      </div>

      {/* Side Badge (Unchanged) */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 z-20 hidden lg:block">
        <span
          className="block text-[10px] uppercase tracking-[0.3em] bg-black text-white font-bold border border-white px-4 py-6 whitespace-nowrap transform rotate-90 translate-x-[45%]"
          
        >
          IMAD DEV
        </span>
      </div>
    </section>
  );
}