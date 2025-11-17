"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollBasedAnimation from "../ScrollBasedAnimation";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";

export default function Hero() {
  const containerRef = useRef();
  const videoRef = useRef();
  const contentRef = useRef();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth scroll-based fade
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Smooth mouse tracking with RAF
  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setMousePos({
          x: (e.clientX / window.innerWidth - 0.5) * 20,
          y: (e.clientY / window.innerHeight - 0.5) * 20,
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const textStyle = {
    transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
    transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black/80"
    >

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 px-6 max-w-6xl mx-auto text-center"
      >
        <div className="space-y-4 lg:space-y-6">
          {/* Line 1 */}
          <ScrollBasedAnimation direction="up" offset={40} delay={0}>
            <h1
              className="text-[4rem] lg:text-[7rem] font-black leading-none uppercase tracking-tight"
              style={{
                ...textStyle,
                WebkitTextStroke: "1px rgba(227, 100, 234, 0.74)",
                color: "transparent",
              }}
            >
              TAKE CREATIVITY
            </h1>
          </ScrollBasedAnimation>

          {/* Main Name */}
          <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
            <h1
              className="text-[6rem] lg:text-[9rem] font-black leading-none uppercase tracking-tighter"
              style={{
                ...textStyle,
                background: `linear-gradient(135deg, #ffffff 0%, ${ACCENT_PINK} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              IMAD KHAN
            </h1>
          </ScrollBasedAnimation>

          {/* Line 2 */}
          <ScrollBasedAnimation direction="up" offset={40} delay={0.2}>
            <h1
              className="text-[5rem] lg:text-[7rem] font-black leading-none uppercase tracking-tight"
              style={{
                ...textStyle,
                WebkitTextStroke: "1px rgba(227, 100, 234, 0.74)",
                color: "transparent",
              }}
            >
              BEYOND
            </h1>
          </ScrollBasedAnimation>
        </div>

        {/* Subtitle */}
        <ScrollBasedAnimation direction="up" offset={30} delay={0.3}>
          <p className="mt-8 text-lg lg:text-xl text-white/70 font-light tracking-wide">
            Full Stack Web Developer & Designer
          </p>
        </ScrollBasedAnimation>
      </div>

      {/* Side Badge */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 z-20 hidden lg:block">
        <span
          className="block text-[10px] uppercase tracking-[0.3em] bg-white text-black font-bold px-4 py-6 whitespace-nowrap transform rotate-90 translate-x-[45%]"
          style={{ borderRadius: "0 0 8px 8px" }}
        >
          NOMINEE
        </span>
      </div>

     
    </section>
  );
}