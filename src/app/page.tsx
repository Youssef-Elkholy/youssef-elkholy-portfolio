import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import TechnicalExpertise from "@/components/expertise/TechnicalExpertise";
import Hero from "@/components/hero/Hero";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Methodology from "@/components/methodology/Methodology";
import WorkSection from "@/components/work/WorkSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <WorkSection />
      <Methodology />
      <About />
      <TechnicalExpertise />
      <Contact />
      <Footer />
    </div>
  );
}
