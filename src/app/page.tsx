import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import TechnicalExpertise from "@/components/expertise/TechnicalExpertise";
import Hero from "@/components/hero/Hero";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Methodology from "@/components/methodology/Methodology";
import SelectedWork from "@/components/projects/SelectedWork";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <SelectedWork />
      <Methodology />
      <About />
      <TechnicalExpertise />
      <Contact />
      <Footer />
    </div>
  );
}
