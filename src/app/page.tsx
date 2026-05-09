"use client";

import { useState } from "react";
import IntroScreen from "@/components/IntroScreen";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import MemoryGallery from "@/components/MemoryGallery";
import ReasonsWhy from "@/components/ReasonsWhy";
import LoveLetter from "@/components/LoveLetter";
import MiniGame from "@/components/MiniGame";
import FutureTogether from "@/components/FutureTogether";
import MusicPlayer from "@/components/MusicPlayer";
import FinalSurprise from "@/components/FinalSurprise";

export default function Home() {
  const [startHeroAnim, setStartHeroAnim] = useState(false);

  return (
    <main className="relative w-full">
      <IntroScreen onFadeStart={() => setStartHeroAnim(true)} />
      <Hero startAnimation={startHeroAnim} />
      
      <Timeline />
      <MemoryGallery />
      <ReasonsWhy />
      <LoveLetter />
      <MiniGame />
      <FutureTogether />
      <MusicPlayer />
      <FinalSurprise />
    </main>
  );
}
