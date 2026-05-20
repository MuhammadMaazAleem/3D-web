"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Elegant fade up for title and elements
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      tl.fromTo(
        ".hero-title",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.2 }
      )
        .fromTo(
          ".hero-subtitle",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.0 },
          "-=0.8"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ".hero-indicator",
          { opacity: 0 },
          { opacity: 0.6, duration: 0.8 },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="design"
      className="min-h-screen flex flex-col justify-center items-center px-6 text-center relative bg-transparent"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-6 relative z-10 pointer-events-auto">
        <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-zinc-950 dark:text-zinc-50">
          The Canvas, <br />
          <span className="text-blue-600 dark:text-blue-500">Reconstructed.</span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          High-performance modular stretcher frames built from recycled ocean plastic. Zero warping. Lifetime stability. Engineered for modern masters.
        </p>

        <div className="hero-cta pt-6">
          <a
            href="#configurator"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all font-medium text-sm shadow-lg shadow-zinc-200 dark:shadow-none hover:translate-y-[-2px]"
          >
            Configure Frame
          </a>
        </div>
      </div>

      {/* Animated micro Scroll indicator */}
      <div className="hero-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto">
        <span className="text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500 font-semibold">Scroll down</span>
        <div className="w-5 h-8 border border-zinc-300 dark:border-zinc-700 rounded-full p-1 flex justify-center">
          <div className="w-1 h-2 bg-zinc-400 dark:bg-zinc-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
