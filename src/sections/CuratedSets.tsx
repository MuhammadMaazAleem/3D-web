"use client";

import Image from "next/image";

type SizeOption = "8x10" | "12x16" | "18x24" | "24x36";
type DepthOption = "thin" | "standard" | "deep";

interface PresetProduct {
  id: string;
  name: string;
  tagline: string;
  size: SizeOption;
  depth: DepthOption;
  color: string;
  colorName: string;
  price: string;
  image: string;
  description: string;
}

const PRESETS: PresetProduct[] = [
  {
    id: "atlantic-mist-preset",
    name: "The Atlantic Studio Stretcher",
    tagline: "Standard Profile Curator Set",
    size: "12x16",
    depth: "standard",
    color: "#e2e8f0",
    colorName: "Atlantic Mist",
    price: "USD $75.00",
    image: "/atlantic-mist.png",
    description: "Frosted slate finish with standard profile depth. The ideal balance between minimal profile presence and museum structural rigidity.",
  },
  {
    id: "ocean-charcoal-preset",
    name: "The Grand Exhibition Stretcher",
    tagline: "Bold Architectural Deep Profile",
    size: "24x36",
    depth: "deep",
    color: "#1a1a1e",
    colorName: "Ocean Charcoal",
    price: "USD $175.00",
    image: "/ocean-charcoal.png",
    description: "Deep dimensional offset creating a strong shadow relief against white walls. Built to stay perfectly flat at monumental scales.",
  },
  {
    id: "kelp-forest-preset",
    name: "The Minimalist Study",
    tagline: "Sleek Low-Profile Frame",
    size: "8x10",
    depth: "thin",
    color: "#2f3e30",
    colorName: "Kelp Forest",
    price: "USD $45.00",
    image: "/kelp-forest.png",
    description: "Sleek low-profile frame pigmented with rich organic algae green. Specifically optimized for compact graphics and desktop placements.",
  },
];

interface CuratedSetsProps {
  onSelectPreset: (size: SizeOption, depth: DepthOption, color: string) => void;
}

export default function CuratedSets({ onSelectPreset }: CuratedSetsProps) {
  const handleLoadPreset = (preset: PresetProduct) => {
    onSelectPreset(preset.size, preset.depth, preset.color);
    
    // Smooth scroll to configurator
    const element = document.getElementById("configurator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="presets" className="py-24 bg-zinc-50 dark:bg-zinc-900 border-t border-b border-zinc-200/50 dark:border-zinc-800/50 relative z-10 pointer-events-auto">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
            Curated Formats
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Pre-Configured Collections
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
            Skip manual specifications and select from our pre-assembled museum formats. Each product is balanced for specific display profiles.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-150 dark:border-zinc-800 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group"
            >
              <div>
                {/* Product Image Frame */}
                <div className="relative aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                  <Image
                    src={preset.image}
                    alt={preset.name}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  
                  {/* Badge */}
                  <span className="absolute top-4 right-4 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full text-zinc-800 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-800/50">
                    {preset.price}
                  </span>
                </div>

                {/* Specs List */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 dark:text-zinc-500 block">
                      {preset.tagline}
                    </span>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {preset.name}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
                    {preset.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="text-[10px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md font-medium">
                      Size: {preset.size}&quot;
                    </span>
                    <span className="text-[10px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md font-medium">
                      Profile: {preset.depth === "thin" ? "Thin (0.8\")" : preset.depth === "standard" ? "Standard (1.5\")" : "Deep (2.5\")"}
                    </span>
                    <span className="text-[10px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: preset.color }} />
                      {preset.colorName}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 border-t border-zinc-50 dark:border-zinc-900 mt-auto">
                <button
                  onClick={() => handleLoadPreset(preset)}
                  className="w-full mt-4 py-3 px-4 rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98] transition-all font-medium text-xs text-center block"
                >
                  Configure & View in 3D
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
