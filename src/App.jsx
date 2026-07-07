import useLenis from "./hooks/useLenis";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Services from "./components/sections/Services";
import Projects from "./components/sections/Projects";
import VideoShowcase from "./components/sections/VideoShowcase";
import Industries from "./components/sections/Industries";
import ProcessSection from "./components/sections/Process";
import Statistics from "./components/sections/Statistics";
import Testimonials from "./components/sections/Testimonials";
import Pricing from "./components/sections/Pricing";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";

// App.jsx simply composes the page from top to bottom, section by section,
// in the order defined in the brief. Reorder sections here if needed --
// each section is fully self-contained and reads its own data.
export default function App() {
  useLenis();

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <Projects />
        <VideoShowcase />
        <Industries />
        <ProcessSection />
        <Statistics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
