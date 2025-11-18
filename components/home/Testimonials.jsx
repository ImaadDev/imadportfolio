"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollBasedAnimation from "../ScrollBasedAnimation";

gsap.registerPlugin(ScrollTrigger);

const ACCENT_PINK = "#ec4899";
const MOBILE_BREAKPOINT = 1024;

const TESTIMONIALS_DATA = [
  {
    id: 1,
    quote: "Imad’s work on our interactive platform was groundbreaking. His use of GSAP and Next.js delivered a truly 'next-level' user experience that surpassed all expectations.",
    name: "Alex Thompson",
    title: "CTO, Innovatech Solutions",
  },
  {
    id: 2,
    quote: "A rare blend of technical mastery and design sensibility. Imad doesn't just write code; he crafts digital art. Highly recommended for complex, high-performance projects.",
    name: "Samantha Lee",
    title: "Lead Designer, Stellar Agency",
  },
  {
    id: 3,
    quote: "The attention to detail in the performance optimization was incredible. Our site scores jumped from 60 to 98, all while adding complex, beautiful animations.",
    name: "Michael Chen",
    title: "Product Manager, Apex Metrics",
  },
  {
    id: 4,
    quote: "Working with Imad was seamless. He delivered ahead of schedule and the final product is both elegant and extremely robust. True creative development.",
    name: "Jessica Lopez",
    title: "CEO, FutureBrand",
  },
];

export default function HorizontalTestimonials() {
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

  // Horizontal scroll for desktop
  useEffect(() => {
    if (isMobile) return;

    const container = cardContainerRef.current;
    if (!container) return;

    const firstCard = container.querySelector(".testimonial-card");
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const cardGap = 160; 
    
    const totalCards = TESTIMONIALS_DATA.length;
    
    const totalContentWidth = (cardWidth * totalCards) + (cardGap * (totalCards - 1));
    
    // Calculate how far to scroll (total width minus the viewable area, which is 50% of the screen width)
    const scrollAmount = totalContentWidth - (window.innerWidth * 0.5); 
    
    const SCROLL_MULTIPLIER = 1.2; 
    const scrollLength = totalContentWidth * SCROLL_MULTIPLIER;

    const ctx = gsap.context(() => {
      gsap.to(container, {
        x: () => `-${scrollAmount}`, // Scroll to the left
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

  // Desktop Rendering (Horizontal Scroll)
  if (!isMobile) {
    return (
      <div ref={triggerRef} className="pin-spacer-wrapper relative bg-black/50"> 
        <section
          ref={sectionRef}
          id="testimonials-horizontal"
          className="relative h-screen w-full flex items-center justify-start overflow-hidden bg-black/50 text-white"
        >
          <div className="flex w-full h-full">
            
            {/* --- Left Side: Fixed Title/Description (Pinned) --- */}
            <div className="sticky top-0 left-0 w-1/3 p-16 flex flex-col justify-center h-full z-20 bg-black/70 backdrop-blur-sm">
              <ScrollBasedAnimation direction="up" offset={40} delay={0}>
                  <h2
                      className="text-[5rem] font-black leading-none uppercase tracking-tight text-transparent"
                      style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
                  >
                      CLIENT
                  </h2>
              </ScrollBasedAnimation>
              <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
                  <h3
                      className="text-[5rem] font-black leading-none uppercase tracking-tighter text-transparent"
                      style={{
                          background: `linear-gradient(135deg, #ffffff 0%, ${ACCENT_PINK} 100%)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                      }}
                  >
                      VOICES
                  </h3>
              </ScrollBasedAnimation>
              <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
                <p className="mt-6 text-xl text-white/70 font-light leading-relaxed">
                  Hear directly from clients on the value delivered, showcasing successful partnerships and outcomes.
                </p>
              </ScrollBasedAnimation>
            </div>
            
            {/* --- Right Side: Scrollable Horizontal Cards --- */}
            <div 
              ref={cardContainerRef} 
              className="flex flex-row items-center h-full py-8 px-16 z-10 space-x-40"
            >
              {TESTIMONIALS_DATA.map((testimonial, idx) => (
                <div 
                  key={testimonial.id} 
                  className={`testimonial-card flex-shrink-0 w-[550px] h-[400px] relative overflow-hidden bg-gray-400/10 p-10 flex flex-col justify-between`}
                  style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
                >
                  <div>
                      <span className="text-pink-500 text-[6rem] leading-none block -mb-8 -mt-4">“</span>
                      <p className="text-xl italic text-white leading-relaxed pt-2">
                          {testimonial.quote}
                      </p>
                  </div>
                  
                  <div className="pt-6 border-t border-white/20">
                    <p className="text-lg font-bold text-pink-400 uppercase tracking-widest">
                      {testimonial.name}
                    </p>
                    <p className="text-sm font-light text-white/60">
                      {testimonial.title}
                    </p>
                  </div>
                  
                  <div className="absolute top-8 right-8 text-[10rem] font-black text-white/5 pointer-events-none">
                      0{idx + 1}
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
    <div id="testimonials" className="relative bg-black/80 min-h-screen text-white">
      {/* 1. Header/Description Area - Fixed/Sticky */}
      <div 
        className="sticky top-0 w-full p-8 flex flex-col justify-center z-20 bg-black/70 backdrop-blur-sm"
      >
        <ScrollBasedAnimation direction="up" offset={40} delay={0}>
          <h2
            className="text-[4rem] font-black uppercase tracking-tight text-transparent"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
          >
            CLIENT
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
            VOICES
          </h3>
        </ScrollBasedAnimation>
        <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
          <p className="mt-4 text-lg text-white/70 leading-relaxed">
            Hear directly from clients on the value delivered, showcasing successful partnerships and outcomes.
          </p>
        </ScrollBasedAnimation>
      </div>

      {/* 2. Project Cards Area - Vertical Scroll */}
      <div 
        ref={cardContainerRef} 
        className="flex flex-col items-center p-8 space-y-12 z-10"
      >
        {TESTIMONIALS_DATA.map((testimonial, idx) => (
          <ScrollBasedAnimation direction="up" offset={40} delay={0.1 * idx} key={testimonial.id} className="w-full">
            <div 
              className={`testimonial-card w-full h-[350px] relative overflow-hidden bg-gray-400/10 p-6 flex flex-col justify-between shadow-xl`}
              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
            >
              <div>
                <span className="text-pink-500 text-[4rem] leading-none block -mb-4 -mt-2">“</span>
                <p className="text-base italic text-white leading-relaxed pt-1">
                    {testimonial.quote}
                </p>
              </div>
              <div className="pt-4 border-t border-white/20">
                <p className="text-sm font-bold text-pink-400 uppercase tracking-widest">
                  {testimonial.name}
                </p>
                <p className="text-xs font-light text-white/60">
                  {testimonial.title}
                </p>
              </div>
            </div>
          </ScrollBasedAnimation>
        ))}
      </div>
    </div>
  );
}