"use client";

import { useState } from "react";
import SidePanel from "@/components/SidePanel";
import HeroSlideshow from "@/components/HeroSlideshow";
import ProjectFeed from "@/components/ProjectFeed";
import PhilosophySection from "@/components/PhilosophySection";
import ProcessSection from "@/components/ProcessSection";
import FounderSection from "@/components/FounderSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <main className="flex flex-col min-h-screen">
      <SidePanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <HeroSlideshow onMenuOpen={() => setPanelOpen(true)} />
      <ProjectFeed />
      <PhilosophySection />
      <ProcessSection />
      <FounderSection />
      <Footer />
    </main>
  );
}
