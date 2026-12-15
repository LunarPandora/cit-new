"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { Finder } from "./Finder";
import { FloatingDock } from "./FloatingDock";
import { Footer } from "./Footer";
import { LazySection } from "./Lazy";
import { Menu } from "./Menu";
import { Pill } from "./Pill";
import { Belief } from "./sections/Belief";
import { Founder } from "./sections/Founder";
import { Hero } from "./sections/Hero";
import { IndexBand } from "./sections/IndexBand";
import { Learning } from "./sections/Learning";
import { Life } from "./sections/Life";
import { Scholarship } from "./sections/Scholarship";
import { Voices } from "./sections/Voices";

/* The heavy sections arrive as their own chunks, and only when the reader
   comes near them. Each one reserves height, so the page does not jump. */
const LearningProgrammes = dynamic(
  () => import("./sections/Learning").then((module) => module.LearningProgrammes),
  { ssr: false, loading: () => <div className="min-h-[1600px] bg-paper" /> },
);
const Research = dynamic(() => import("./sections/Research").then((module) => module.Research), {
  ssr: false,
  loading: () => <div className="min-h-[900px] bg-[#101114]" />,
});
const Costs = dynamic(() => import("./sections/Costs").then((module) => module.Costs), {
  ssr: false,
  loading: () => <div className="min-h-[1200px] bg-paper" />,
});
const Future = dynamic(() => import("./sections/Future").then((module) => module.Future), {
  ssr: false,
  loading: () => <div className="min-h-[1100px] bg-paper-2" />,
});
const Record = dynamic(() => import("./sections/Record").then((module) => module.Record), {
  ssr: false,
  loading: () => <div className="min-h-[900px] bg-paper" />,
});

export function EditorialPage() {
  const [menu, setMenu] = useState(false);
  const [finder, setFinder] = useState(false);

  const openSearch = useCallback(() => {
    setMenu(false);
    setFinder(true);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setFinder((value) => !value);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div id="top" className="bg-paper text-ink">
      <Pill onSearch={openSearch} onMenu={() => setMenu(true)} menuOpen={menu} />

      <main>
        <Hero />
        <IndexBand />
        <Founder />
        <Belief />

        <Learning />
        <LazySection minHeight={1500}>
          <LearningProgrammes />
        </LazySection>

        <LazySection minHeight={900}>
          <Research />
        </LazySection>

        <LazySection minHeight={1200}>
          <Life />
        </LazySection>

        <LazySection minHeight={700}>
          <Voices />
        </LazySection>

        <LazySection minHeight={1300}>
          <Costs />
        </LazySection>

        <LazySection minHeight={560}>
          <Scholarship />
        </LazySection>

        <LazySection minHeight={1100}>
          <Future />
        </LazySection>

        <LazySection minHeight={900}>
          <Record />
        </LazySection>
      </main>

      <Footer onSearch={openSearch} />

      <FloatingDock hidden={menu || finder} />
      <Menu open={menu} onClose={() => setMenu(false)} onSearch={openSearch} />
      <Finder open={finder} onClose={() => setFinder(false)} />
    </div>
  );
}
