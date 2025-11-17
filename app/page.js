import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Projects from "@/components/home/Projects";
import TechStack from "@/components/home/TechStack";



export default function Home() {
  return (
    <main>
      <Hero  />
      <About />
            <TechStack/>
            
      <Projects/>
    </main>
  );
}
