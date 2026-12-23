"use client";

import { useMode } from "@/components/system/ModeProvider";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Work } from "@/components/sections/Work";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { Experience } from "@/components/sections/Experience";
import { Sailing } from "@/components/sections/Sailing";
import { TechStack } from "@/components/sections/TechStack";
import { Contact } from "@/components/sections/Contact";

export function HomeSections() {
  const { mode } = useMode();

  return (
    <>
      <Hero />
      <Stats />
      {mode === "engineer" ? (
        <>
          <Work />
          <WhatIDo />
          <Experience />
          <Sailing />
          <TechStack />
        </>
      ) : (
        <Sailing />
      )}
      <Contact />
    </>
  );
}
