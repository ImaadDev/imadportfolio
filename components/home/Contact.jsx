"use client";

import { useRef, useState } from "react";
import { Send, Mail, Github, Linkedin, MessageSquare, ChevronRight } from "lucide-react";
import ScrollBasedAnimation from "../ScrollBasedAnimation";

const ACCENT_PINK = "#ec4899";

// Custom Hook for Subtle Parallax Tilt on Hover (Similar to About.jsx)
const useTilt = (maxTilt = 5) => {
    const ref = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate normalized positions (-1 to 1)
        const normalizeX = (e.clientX - centerX) / (rect.width / 2);
        const normalizeY = (e.clientY - centerY) / (rect.height / 2);

        // Apply tilt
        setTilt({
            x: normalizeY * maxTilt, // Y movement controls X tilt
            y: -normalizeX * maxTilt, // X movement controls Y tilt
        });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
    };

    const style = {
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.5s ease-out, box-shadow 0.5s ease-out',
    };

    return { ref, style, handleMouseMove, handleMouseLeave };
};


export default function ContactCreative() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success' or 'error'
  
  // Apply the custom tilt hook to the form element
  const { ref: formRef, style: formStyle, handleMouseMove, handleMouseLeave } = useTilt(3);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (submissionStatus) setSubmissionStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);

    // --- Mock Submission Logic ---
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000)); 
      setSubmissionStatus('success');
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    { icon: Mail, label: "imad.khan@example.com", href: "mailto:imad.khan@example.com" },
    { icon: Linkedin, label: "Imad Khan", href: "https://linkedin.com/in/imadkhan", target: "_blank" },
    { icon: Github, label: "imaddev", href: "https://github.com/imaddev", target: "_blank" },
  ];

  return (
    <section
      id="contact"
      className="relative flex items-center justify-center min-h-[90vh] px-6 py-24 lg:py-32 overflow-hidden bg-black text-white"
    >
      {/* Dynamic Background Grid Pattern (New Aesthetic Element) */}
      <div className="absolute inset-0 bg-repeat [background-image:linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] [background-size:60px_60px] opacity-10 -z-10" />

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* --- Left Side: Header & Creative Details --- */}
        <div className="space-y-6">
          
          <ScrollBasedAnimation direction="up" offset={40} delay={0}>
            <h2
              className="text-[11vw] sm:text-[7vw] lg:text-[4.5rem] font-black leading-none uppercase tracking-tight text-right lg:text-left"
              style={{
                WebkitTextStroke: "1px rgba(227, 100, 234, 0.74)", 
                color: "transparent",
              }}
            >
              PROJECT
            </h2>
          </ScrollBasedAnimation>

          <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
            <h3
              className="text-[9vw] sm:text-[6vw] lg:text-[4rem] font-black leading-tight uppercase tracking-tighter text-right lg:text-left"
              style={{
                background: `linear-gradient(135deg, #ffffff 30%, ${ACCENT_PINK} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              INQUIRY 📞
            </h3>
          </ScrollBasedAnimation>

          <ScrollBasedAnimation direction="up" offset={30} delay={0.2}>
            <p className="text-xl text-white/70 font-light leading-relaxed pt-4 text-right lg:text-left border-b-2 border-pink-500/30 pb-4">
              Ready to turn a complex vision into a **seamless digital reality?** Let's discuss your high-performance web needs and make something truly **impactful**.
            </p>
          </ScrollBasedAnimation>
          
          {/* Enhanced Contact Links */}
          <div className="space-y-4 pt-6">
            {contactLinks.map((link, index) => (
              <ScrollBasedAnimation key={index} direction="right" offset={40} delay={0.3 + index * 0.1}>
                <a 
                  href={link.href} 
                  target={link.target || "_self"}
                  className="flex items-center gap-4 text-white text-lg group bg-white/5 p-3 rounded-lg border border-pink-500/10 hover:bg-pink-500/10 transition-all duration-300 transform hover:translate-x-2"
                >
                  <link.icon className="w-5 h-5 text-pink-400 group-hover:text-white transition-colors duration-300 flex-shrink-0" />
                  <span className="font-semibold tracking-wide">
                    {link.label}
                  </span>
                  <ChevronRight className="w-4 h-4 ml-auto text-white/50 group-hover:text-white" />
                </a>
              </ScrollBasedAnimation>
            ))}
          </div>
          
          <ScrollBasedAnimation direction="up" offset={20} delay={0.7}>
            <div className="text-white/50 text-xs uppercase tracking-[0.3em] pt-4 text-right lg:text-left">
                Secured and Responsive Communication.
            </div>
          </ScrollBasedAnimation>
        </div>

        {/* --- Right Side: Contact Form with Tilt Effect --- */}
        <ScrollBasedAnimation direction="up" offset={40} delay={0.1}>
          <form 
            ref={formRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onSubmit={handleSubmit}
            className="p-8 lg:p-12 bg-gray-900/70 border-4 border-pink-500/50 shadow-2xl shadow-pink-500/30 backdrop-blur-md space-y-6 relative z-10"
            // Retained the clipPath but applied the dynamic style from the hook
            style={{ ...formStyle, clipPath: "polygon(5% 0, 100% 5%, 95% 100%, 0 95%)" }} 
          >
            <h4 className="text-3xl font-extrabold text-white flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-pink-500"/> Initiate Contact
            </h4>
            <div className="w-full h-[2px] bg-pink-500/50 mb-4" />

            {/* Input Field: Name (Styling changes for aggressive look) */}
            <div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Full Name"
                required
                className="w-full px-4 py-3 bg-gray-800 border-b-2 border-pink-500/50 focus:border-pink-500 focus:ring-pink-500 text-white placeholder-gray-500 outline-none transition-colors duration-300"
              />
            </div>

            {/* Input Field: Email */}
            <div>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Professional Email"
                required
                className="w-full px-4 py-3 bg-gray-800 border-b-2 border-pink-500/50 focus:border-pink-500 focus:ring-pink-500 text-white placeholder-gray-500 outline-none transition-colors duration-300"
              />
            </div>

            {/* Input Field: Message */}
            <div>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Details about your project (Budget, Timeline, Scope...)"
                required
                className="w-full px-4 py-3 bg-gray-800 border-b-2 border-pink-500/50 focus:border-pink-500 focus:ring-pink-500 text-white placeholder-gray-500 outline-none transition-colors duration-300 resize-none"
              />
            </div>

            {/* Submission Status */}
            {submissionStatus && (
              <p className={`font-semibold text-center py-2 rounded ${submissionStatus === 'success' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-red-900/50 text-red-400'}`}>
                {submissionStatus === 'success' ? '✅ Message received! I will respond promptly.' : '❌ Submission failed. Please try again or email directly.'}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-black uppercase tracking-widest text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg
                ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 transform hover:scale-[1.02]'}
              `}
              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div>
                  TRANSMITTING DATA...
                </>
              ) : (
                <>
                  START PROJECT <Send className="w-4 h-4 ml-2" />
                </>
              )}
            </button>
          </form>
        </ScrollBasedAnimation>
      </div>
    </section>
  );
}