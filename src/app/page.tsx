import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";
import SelectedWork from "@/components/projects/SelectedWork";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <SelectedWork />
      <section id="about" className="min-h-screen" />
      <section id="methodology" className="min-h-screen" />
      <section id="contact" className="min-h-screen" />
    </div>
  );
}
