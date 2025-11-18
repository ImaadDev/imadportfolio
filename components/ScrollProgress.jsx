"use client";

import { useState, useEffect } from "react";

export default function ScrollProgress() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Total scrollable height
      const fullHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPosition = window.scrollY;

      if (fullHeight > 0) {
        const percentage = (scrollPosition / fullHeight) * 100;
        setScrollPercentage(Math.min(100, percentage));
      } else {
        setScrollPercentage(0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const percentText = `${Math.round(scrollPercentage)}`;

  // The width/height of the orb
  const orbSize = 40; 

  return (
    // Fixed container at the bottom.
    <div className="fixed bottom-0 left-0 w-full z-40 h-10 pointer-events-none">
      
      {/* 1. Ultra-Thin Baseline (Minimalist) */}
      <div className="w-full h-0.5 bg-gray-600/50 absolute bottom-2" />

      {/* 2. Dynamic Progress Container (This container's width tracks the scroll) */}
      <div
        className="absolute bottom-2 left-0 h-0.5 transition-all duration-150 ease-out"
        style={{ width: `${scrollPercentage}%` }} // Dynamic width
      >
        
        {/* Gradient Trail: Stretched to the width of the dynamic container */}
        <div 
          className="w-full h-full bg-gradient-to-r from-pink-500 to-cyan-400 shadow-lg shadow-cyan-500/50" 
        />
        
        {/* 3. Neon Focus Orb (Attached to the RIGHT edge of the dynamic container) */}
        <div 
          className="absolute right-0 top-1/2 transition-all duration-150 ease-out"
          style={{
            // KEY FIX: We translate the orb LEFT by half its size to center it on the right edge.
            // We translate UP by 50% to align it perfectly with the baseline.
            transform: `translateX(50%) translateY(-50%)`, 
            width: `${orbSize}px`,
            height: `${orbSize}px`,
            
            // Visibility only when scrolling has begun
            opacity: scrollPercentage > 1 ? 1 : 0, 
            transition: 'transform 150ms ease, opacity 300ms ease',
          }}
        >
          <div 
            className="w-full h-full flex items-center justify-center rounded-full border-2 border-cyan-400 bg-black/80 backdrop-blur-sm shadow-xl"
            style={{
              // Creative Glowing/Neon Shadow
              boxShadow: '0 0 10px #06b6d4, 0 0 20px #f472b6, inset 0 0 8px rgba(255, 255, 255, 0.5)',
            }}
          >
            {/* Percentage Text inside the Orb */}
            <span 
              className="text-sm font-extrabold tracking-tight"
              style={{
                backgroundImage: 'linear-gradient(45deg, #06b6d4, #ec4899)', 
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {percentText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}