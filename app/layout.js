import { Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeToggle";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import Menubar from "../components/ui/Menubar";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});



export const metadata = {
  title: "Imad Hussain - Full-Stack Web Developer Portfolio",
  description: "Ultra-smooth, lightweight portfolio showcasing Next.js, Tailwind CSS, GSAP, and Lenis expertise. Professional web development projects and skills.",
  keywords: ["web developer", "full-stack", "Next.js", "React", "Tailwind CSS", "GSAP", "portfolio"],
  authors: [{ name: "Imad Hussain" }],
  openGraph: {
    title: "Imad Hussain - Full-Stack Web Developer",
    description: "Professional portfolio with smooth animations and modern technologies",
    url: "https://imadhussain.dev",
    siteName: "Imad Hussain Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Imad Hussain Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imad Hussain - Full-Stack Web Developer",
    description: "Professional portfolio with smooth animations",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} antialiased bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300`}
      >
        <ThemeProvider>
          {/* Fixed Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            src="https://www.pexels.com/download/video/30767356/"
            className="fixed inset-0 w-full h-full object-cover opacity-130 -z-10"
            poster="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1920&q=80"
          >
          </video>

          <SmoothScrollProvider>
            <Menubar/>
            {children}
            <Footer/>
          </SmoothScrollProvider>
        </ThemeProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Imad Hussain",
            "jobTitle": "Full-Stack Web Developer",
            "url": "https://imadhussain.dev",
            "sameAs": [
              "https://github.com/imadhussain",
              "https://linkedin.com/in/imadhussain"
            ],
            "knowsAbout": [
              "JavaScript",
              "React",
              "Next.js",
              "Node.js",
              "MongoDB",
              "Tailwind CSS",
              "GSAP",
              "Lenis"
            ]
          }),
        }}
      />
    </body>
  </html>
  );
}
