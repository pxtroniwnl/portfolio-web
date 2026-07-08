import { LiquidBackground } from "@/components/LiquidBackground";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhatIDo } from "@/components/WhatIDo";
import { Work } from "@/components/Work";
import { Background } from "@/components/Background";
import { Stack } from "@/components/Stack";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div id="top">
      <LiquidBackground />
      <Nav />
      <main className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <Hero />
        <WhatIDo />
        <Work />
        <Background />
        <Stack />
        <Contact />
      </main>
    </div>
  );
}
