"use client";

import { cn } from "@/lib/utils";

interface ConfigPanelProps {
  activeSize: "8x10" | "12x16" | "18x24" | "24x36";
  setActiveSize: (size: "8x10" | "12x16" | "18x24" | "24x36") => void;
  activeDepth: "thin" | "standard" | "deep";
  setActiveDepth: (depth: "thin" | "standard" | "deep") => void;
  activeColor: string;
  setActiveColor: (color: string) => void;
  price: string;
  isConnecting: boolean;
  onCheckout: () => void;
}

const COLORS = [
  { name: "Ocean Charcoal", hex: "#1a1a1e", label: "Midnight ocean matte" },
  { name: "Atlantic Mist", hex: "#e2e8f0", label: "Frosted high-precision slate" },
  { name: "Kelp Forest", hex: "#2f3e30", label: "Deep micro-algae pigment" },
];

const SIZES = [
  { value: "8x10", label: "8 × 10\"", desc: "Desktop & Small study" },
  { value: "12x16", label: "12 × 16\"", desc: "Gallery standard" },
  { value: "18x24", label: "18 × 24\"", desc: "Mid-size exhibition" },
  { value: "24x36", label: "24 × 36\"", desc: "Grand-scale installation" },
] as const;

const DEPTHS = [
  { value: "thin", label: "Thin (0.8\")", desc: "Sleek low-profile alignment" },
  { value: "standard", label: "Standard (1.5\")", desc: "High-end art standard" },
  { value: "deep", label: "Deep (2.5\")", desc: "Bold architectural shadow" },
] as const;

export default function ConfigPanel({
  activeSize,
  setActiveSize,
  activeDepth,
  setActiveDepth,
  activeColor,
  setActiveColor,
  price,
  isConnecting,
  onCheckout,
}: ConfigPanelProps) {

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 p-6 md:p-8 justify-between border-t md:border-t-0 md:border-l border-zinc-100 dark:border-zinc-800">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
            Recycled Ocean Plastic
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Formaet Stretcher
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            A premium, high-precision modular canvas stretching frame engineered for museum-grade performance.
          </p>
        </div>

        {/* 1. SIZES */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            1. Select Size (Inches)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {SIZES.map((size) => (
              <button
                key={size.value}
                onClick={() => setActiveSize(size.value)}
                className={cn(
                  "flex flex-col text-left p-3.5 rounded-xl border transition-all duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 focus:outline-none",
                  activeSize === size.value
                    ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50/10 dark:border-blue-500 dark:ring-blue-500"
                    : "border-zinc-200 dark:border-zinc-800 bg-transparent"
                )}
              >
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {size.label}
                </span>
                <span className="text-xxs text-zinc-400 dark:text-zinc-500 mt-1">
                  {size.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. DEPTH */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            2. Choose Profile Depth
          </label>
          <div className="space-y-2.5">
            {DEPTHS.map((depth) => (
              <button
                key={depth.value}
                onClick={() => setActiveDepth(depth.value)}
                className={cn(
                  "flex items-center justify-between w-full text-left p-3.5 rounded-xl border transition-all duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 focus:outline-none",
                  activeDepth === depth.value
                    ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50/10 dark:border-blue-500 dark:ring-blue-500"
                    : "border-zinc-200 dark:border-zinc-800 bg-transparent"
                )}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {depth.label}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">
                    {depth.desc}
                  </span>
                </div>
                <div
                  className={cn(
                    "w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors",
                    activeDepth === depth.value
                      ? "border-blue-600 bg-blue-600 dark:border-blue-500 dark:bg-blue-500"
                      : "border-zinc-300 dark:border-zinc-700"
                  )}
                >
                  {activeDepth === depth.value && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. MATERIAL COLOR */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            3. Frame Pigment Finish
          </label>
          <div className="flex gap-4">
            {COLORS.map((col) => (
              <button
                key={col.hex}
                onClick={() => setActiveColor(col.hex)}
                className={cn(
                  "w-10 h-10 rounded-full border-2 transition-all relative flex items-center justify-center hover:scale-105",
                  activeColor === col.hex
                    ? "border-blue-600 scale-105 dark:border-blue-400"
                    : "border-transparent"
                )}
                title={col.name}
              >
                <span
                  className="w-8 h-8 rounded-full block border border-zinc-200 dark:border-zinc-800"
                  style={{ backgroundColor: col.hex }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic pricing and action footer */}
      <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Price</span>
          <span className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {price}
          </span>
        </div>

        <button
          onClick={onCheckout}
          disabled={isConnecting}
          className={cn(
            "w-full py-4 px-6 rounded-xl text-white font-medium text-center transition-all focus:outline-none flex items-center justify-center gap-2",
            isConnecting
              ? "bg-zinc-400 cursor-not-allowed dark:bg-zinc-800 text-zinc-300"
              : "bg-blue-600 hover:bg-blue-700 active:scale-98 dark:bg-blue-600 dark:hover:bg-blue-500"
          )}
        >
          {isConnecting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Connecting Shopify Store...</span>
            </>
          ) : (
            <span>Checkout Instantly</span>
          )}
        </button>
        <p className="text-center text-[10px] text-zinc-400 dark:text-zinc-500">
          Secure payment checkout hosted & processed directly by Shopify.
        </p>
      </div>
    </div>
  );
}
