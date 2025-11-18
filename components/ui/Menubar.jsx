"use client";

import { useState, useEffect, useRef } from "react";
import { Home, User, FolderKanban, Mail,Briefcase, MessageSquare, Menu, X } from "lucide-react";
import gsap from "gsap";

export default function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const circleRef = useRef(null);

  const menuItems = [
    { icon: Home, label: "Home", href: "#hero" },
    { icon: User, label: "About", href: "#about" },
    { icon: FolderKanban, label: "Projects", href: "#projects" },
    { icon: Mail, label: "Contact", href: "#contact" },
    { icon: MessageSquare, label: "Testimonial", href: "#testimonial" },
    { icon: Briefcase, label: "Experience", href: "#contact" },

  ];

  useEffect(() => {
    const menu = menuRef.current;
    const button = buttonRef.current;
    const circle = circleRef.current;

    if (!menu || !button || !circle) return;

    if (open) {
      // Rotate button
      gsap.to(button, {
        rotation: 90,
        duration: 0.4,
        ease: "power2.out",
      });

      // Expand circle
      gsap.to(circle, {
        scale: 1.2,
        duration: 0.3,
        ease: "power2.out",
      });

      // Stagger menu items with radial layout
      gsap.fromTo(
        menu.children,
        {
          x: 0,
          y: 0,
          opacity: 0,
          scale: 0,
        },
        {
          x: (i) => -Math.cos((i * Math.PI) / 8) * 120,
          y: (i) => Math.sin((i * Math.PI) / 8) * 120,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(2)",
        }
      );
    } else {
      // Reset button
      gsap.to(button, {
        rotation: 0,
        duration: 0.4,
        ease: "power2.out",
      });

      // Shrink circle
      gsap.to(circle, {
        scale: 1,
        duration: 0.3,
        ease: "power2.in",
      });

      // Hide menu items
      gsap.to(menu.children, {
        x: 0,
        y: 0,
        opacity: 0,
        scale: 0,
        duration: 0.3,
        stagger: 0.04,
        ease: "power2.in",
      });
    }
  }, [open]);

  const handleItemClick = () => {
    if (open) setOpen(false);
  };

  return (
    <div className="fixed top-8 right-8 z-50">
      {/* Menu Items Container */}
      <div ref={menuRef} className="absolute top-0 right-10">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <a
              key={idx}
              href={item.href}
              onClick={handleItemClick}
              className="absolute top-0 right-0 w-14 h-14 flex items-center justify-center text-white border border-pink-300 rounded-full shadow-lg hover:text-pink-500 transition-colors duration-300 group"
              style={{
                opacity: 0,
                transform: "scale(0)",
              }}
            >
              <Icon className="w-7 h-7 group-hover:scale-110 transition-transform duration-200" />
              
              {/* Label Tooltip */}
              <span className="absolute right-full mr-3 px-3 py-1.5 bg-black text-white text-sm font-medium whitespace-nowrap rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>

      {/* Main Button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="relative w-16 h-16 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {/* Background Circle Animation */}
        <div
          ref={circleRef}
          className="absolute inset-0 opacity-30"
          style={{ transform: "scale(1)" }}
        />

        {/* Icon Container */}
        <div className="relative w-10 h-10">
          <Menu
            className={`absolute inset-0 w-10 h-10 transition-all duration-300 ${
              open ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
            }`}
          />
          <X
            className={`absolute inset-0 w-10 h-10 transition-all duration-300 ${
              open ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
            }`}
          />
        </div>
      </button>

      {/* Decorative Ring */}
      <div
        className={`absolute inset-0 w-16 h-16 rounded-full border border-pink-500/30 transition-all duration-500 ${
          open ? "scale-[2.5] opacity-0" : "scale-100 opacity-100"
        }`}
        style={{ pointerEvents: "none" }}
      />
    </div>
  );
}