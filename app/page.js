import Contact from "@/components/sections/Contact";
import Flowchart from "@/components/sections/Flowchart";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import HowWeWork from "@/components/sections/HowWeWork";
import Insights from "@/components/sections/Insights";
import Navbar from "@/components/sections/Navbar";
import Philosophy from "@/components/sections/Philosophy";
import Problem from "@/components/sections/Problem";
import WhatWeBuild from "@/components/sections/WhatWeBuild";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Philosophy />
      <Problem />
      <Flowchart />
      <WhatWeBuild />
      <HowWeWork />
      <Insights />
      <Contact />
      <Footer />
      {/* sections coming one by one */}
    </main>
  );
}