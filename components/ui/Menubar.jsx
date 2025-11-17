"use client";

import { useState, useEffect, useRef } from "react";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaTimes, FaBars } from "react-icons/fa";
import gsap from "gsap";
import { ThemeToggle } from "../ThemeToggle";

export default function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const menuItems = [
    { icon: <FaHome />, label: "Home", href: "#hero" },
    { icon: <FaUser />, label: "About", href: "#about" },
    { icon: <FaProjectDiagram />, label: "Projects", href: "#projects" },
    { icon: <FaEnvelope />, label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const menu = menuRef.current;
    const button = buttonRef.current;
    
    // Ensure the initial state for the 'X' icon is correct before running the animation.
    if (!menu || !button) return;

    // --- GSAP Animation Logic ---
    if (open) {
      // Animate button rotation (FaBars hides, FaTimes shows)
      gsap.to(button, { rotation: 45, duration: 0.3, ease: "power2.out" });
      gsap.to(button.children[0], { opacity: 0, duration: 0.1 }); // Hide FaBars
      gsap.to(button.children[1], { opacity: 1, duration: 0.1, delay: 0.2 }); // Show FaTimes

      // Animate menu items appearing with stagger (Downward motion for top position)
      gsap.fromTo(
        menu.children,
        { y: -20, opacity: 0, scale: 0.8 }, // Start from above (-20)
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 0.1,
          // Set click handler to close menu on item click
          onComplete: () => {
            gsap.set(menu.children, { pointerEvents: 'auto' });
          }
        }
      );
    } else {
      // Animate button back
      gsap.to(button, { rotation: 0, duration: 0.3, ease: "power2.out" });
      gsap.to(button.children[0], { opacity: 1, duration: 0.1, delay: 0.2 }); // Show FaBars
      gsap.to(button.children[1], { opacity: 0, duration: 0.1 }); // Hide FaTimes

      // Animate menu items disappearing (Upward motion for top position)
      gsap.to(menu.children, {
        y: -20, // Move items up
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        stagger: 0.05,
        ease: "power2.in",
        onStart: () => {
             gsap.set(menu.children, { pointerEvents: 'none' }); // Disable clicks during hide animation
        }
      });
    }
  }, [open]);

  // Handle click on menu item to close the menu
  const handleItemClick = () => {
    // Only close the menu if it's currently open
    if (open) {
      setOpen(false);
    }
  };

  return (
    // 📐 Key Change: Positioning changed from bottom-8 to top-8, and items are now stacked vertically below the button.
    <div className="fixed top-8 right-8 z-50 flex flex-col items-end">
      
    

      {/* Floating Button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="w-16 h-16 rounded-full text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110  z-50"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {/* We use FaBars and FaTimes and control their opacity/rotation via GSAP */}
        <FaBars size={40} className={`absolute ${open ? 'opacity-0' : 'opacity-100'}`} />
        <FaTimes size={40} className={`absolute ${open ? 'opacity-100' : 'opacity-0'}`} />
      </button>

      {/* Menu Items Container - Positioned above the button when open */}
      <div ref={menuRef} className="flex flex-col items-end space-y-3 mt-4"> {/* Changed mb-4 to mt-4 */}
        {menuItems.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            onClick={handleItemClick} // Close menu on click
            className="group flex items-center space-x-3 bg-[var(--background)]/10 backdrop-blur-md hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 hover:text-white text-[var(--foreground)] px-5 py-3 rounded-full transition-all duration-300 shadow-xl hover:shadow-pink-500/25 border border-[var(--foreground)]/20 hover:border-pink-400/50"
            // Initial positioning set by style for clean GSAP target
            style={{
              transform: `translateY(${open ? 0 : -20}px)`, // Items hide above (-20px)
              opacity: open ? 1 : 0,
              pointerEvents: open ? 'auto' : 'none', // Disable clicks when hidden
            }}
          >
            <span className="font-semibold tracking-wide">{item.label}</span>
            <span className="text-lg group-hover:scale-110 transition-transform duration-200">
              {item.icon}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}