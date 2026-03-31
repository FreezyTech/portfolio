import About from "@/components/Layout/pages/About/About";
import Contact from "@/components/Layout/pages/Contact/Contact";
import Hero from "@/components/Layout/pages/Hero/Hero";
import Navbar from "@/components/Layout/pages/Navbar/Navbar";
import Services from "@/components/Layout/pages/Services/Services";
import Testimonials from "@/components/Layout/pages/Testimonials/Testimonials";
import Work from "@/components/Layout/pages/Work/Work";


export default function Home() {
  return (
    <main>
    <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <Work/>
      <Testimonials/>
      <Contact/>
    </main>

  );
}