"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MaterialHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Fade in the narrative text elements sequentially
      gsap.fromTo(
        ".fade-element",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "bottom 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Smooth zoom into the visual material mockup card
      gsap.fromTo(
        cardRef.current,
        { scale: 0.85, filter: "brightness(0.7)" },
        {
          scale: 1,
          filter: "brightness(1)",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="materials"
      ref={containerRef}
      className="min-h-screen bg-transparent text-zinc-900 dark:text-zinc-50 flex flex-col justify-center py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Decorative ambient glowing grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293705_1px,transparent_1px),linear-gradient(to_bottom,#1f293705_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Descriptive Material Copy */}
        <div ref={textRef} className="lg:col-span-6 space-y-8 pointer-events-auto">
          <div className="fade-element inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
            Engineered Aesthetics
          </div>
          
          <h2 className="fade-element text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-zinc-900 dark:text-zinc-50">
            Formed by the sea. Refined for art.
          </h2>

          <p className="fade-element text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
            Every Formaet stretcher frame is crafted entirely from ocean-bound PET plastic, recovered from coastal ecosystems worldwide. By transforming waste into precision-engineered, museum-grade stretchers, we ensure your art rests on structural durability that respects the planet.
          </p>

          <div className="fade-element grid grid-cols-2 gap-6 pt-4">
            <div className="border-l border-blue-600 pl-4 space-y-1">
              <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-500">100%</span>
              <span className="block text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Recycled Ocean PET</span>
            </div>
            <div className="border-l border-blue-600 pl-4 space-y-1">
              <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-500">0.05mm</span>
              <span className="block text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Precision Tolerance</span>
            </div>
          </div>
        </div>

        {/* Dynamic Zooming Visual Representative Card */}
        <div className="lg:col-span-6 flex justify-center pointer-events-auto">
          <div
            ref={cardRef}
            className="w-full max-w-[500px] aspect-[4/5] rounded-3xl overflow-hidden relative border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black shadow-2xl flex flex-col justify-end p-8 group cursor-pointer"
          >
            {/* Textured background mimicry */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#3b82f6_0%,transparent_60%)] group-hover:scale-110 transition-transform duration-700" />
            
            {/* Flowing modern waves representing ocean plastic processing */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-3">
              <span className="text-xxs uppercase tracking-widest text-blue-400 font-semibold">Material Profile</span>
              <h3 className="text-2xl font-bold text-zinc-50">Micro-polymer Composite</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Formaet&apos;s proprietary formulation adds microscopic carbon glass fibers to recycled plastics, creating zero warping, absolute dimensional stability, and complete moisture resilience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
