import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Projects from "@/components/home/Projects";
import TechStack from "@/components/home/TechStack";
import Experience from "@/components/home/Experience";
import Testimonials from "@/components/home/Testimonials";
import Contact from '@/components/home/Contact'
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress/>
      <Hero  />
      <About />
            <TechStack/>
            
      <Projects/>
      <Experience/>
      <Testimonials/>
      <Contact/>
    </main>
  );
}
