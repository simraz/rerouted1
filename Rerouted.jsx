import React, { useEffect, useRef, useState } from "react";
import HeaderScene from "./src/components/HeaderScene";
import GraphSections from "./src/components/GraphSections";
import StorySection from "./src/components/StorySection";
import SiteFooter from "./src/components/SiteFooter";

export default function Rerouted() {
  const [introStep, setIntroStep] = useState(0);
  const [pieHover, setPieHover] = useState(null);
  const [activeGraph, setActiveGraph] = useState(0);

  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const section4Ref = useRef(null);
  const section5Ref = useRef(null);
  const section6Ref = useRef(null);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 630px)").matches;
    document.documentElement.style.overflow = introStep >= 3 || isMobile ? "auto" : "hidden";
    return () => {
      document.documentElement.style.overflow = "auto";
    };
  }, [introStep]);

  useEffect(() => {
    const sections = [
      { ref: section2Ref, graph: 1 },
      { ref: section3Ref, graph: 2 },
      { ref: section4Ref, graph: 3 },
      { ref: section5Ref, graph: 4 },
      { ref: section6Ref, graph: 5 }
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const matched = sections.find((s) => s.ref.current === entry.target);
          if (matched) setActiveGraph(matched.graph);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach(({ ref }) => ref.current && observer.observe(ref.current));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <HeaderScene
        introStep={introStep}
        setIntroStep={setIntroStep}
        pieHover={pieHover}
        setPieHover={setPieHover}
      />
      <GraphSections
        refs={{ section2Ref, section3Ref, section4Ref, section5Ref, section6Ref }}
        activeGraph={activeGraph}
      />
      <StorySection />
      <SiteFooter />
    </>
  );
}
