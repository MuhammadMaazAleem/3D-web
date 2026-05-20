"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import MaterialHero from "@/sections/MaterialHero";
import CuratedSets from "@/sections/CuratedSets";
import ConfigPanel from "@/components/ConfigPanel";
import { getProductData, createCheckout, ShopifyVariant } from "@/lib/shopify";

// Dynamically import CanvasContainer with SSR disabled to prevent WebGL compile failures
const CanvasContainer = dynamic(() => import("@/3d/CanvasContainer"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 z-50">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs uppercase tracking-widest text-zinc-500 font-medium">Initializing Formaet 3D...</p>
      </div>
    </div>
  ),
});

type SizeOption = "8x10" | "12x16" | "18x24" | "24x36";
type DepthOption = "thin" | "standard" | "deep";

// Static price lists matching standard modular stretching frames
const PRICE_SHEET: Record<SizeOption, Record<DepthOption, number>> = {
  "8x10": { thin: 45, standard: 55, deep: 65 },
  "12x16": { thin: 65, standard: 75, deep: 85 },
  "18x24": { thin: 85, standard: 95, deep: 115 },
  "24x36": { thin: 125, standard: 145, deep: 175 },
};

export default function Home() {
  const [size, setSize] = useState<SizeOption>("12x16");
  const [depth, setDepth] = useState<DepthOption>("standard");
  const [color, setColor] = useState<string>("#1a1a1e");
  const [mobileOptimized, setMobileOptimized] = useState(false);
  
  // Shopify integration states
  const [shopifyVariants, setShopifyVariants] = useState<ShopifyVariant[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);

  // Responsive device monitor
  useEffect(() => {
    const handleResize = () => {
      setMobileOptimized(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Shopify client loading
  useEffect(() => {
    async function loadShopifyData() {
      const product = await getProductData("formaet-modular-stretcher");
      if (product && product.variants) {
        setShopifyVariants(product.variants);
      }
    }
    loadShopifyData();
  }, []);

  // Compute standard or Shopify active price and variant ID
  const getDisplayPriceAndVariant = () => {
    const matchedVariant = shopifyVariants.find((v) => {
      const options = v.selectedOptions || [];
      const hasSize = options.some(
        (o) => o.name.toLowerCase() === "size" && o.value.toLowerCase() === size.toLowerCase()
      );
      const hasDepth = options.some(
        (o) => o.name.toLowerCase() === "depth" && o.value.toLowerCase() === depth.toLowerCase()
      );
      return hasSize && hasDepth;
    });

    if (matchedVariant) {
      return {
        price: `${matchedVariant.price.currencyCode} $${parseFloat(matchedVariant.price.amount).toFixed(2)}`,
        variantId: matchedVariant.id,
      };
    }

    const cost = PRICE_SHEET[size][depth];
    return {
      price: `USD $${cost.toFixed(2)}`,
      variantId: null,
    };
  };

  const { price, variantId } = getDisplayPriceAndVariant();

  // Shopify redirect mutation handler
  const handleCheckout = async () => {
    setIsConnecting(true);
    try {
      if (variantId) {
        const checkoutUrl = await createCheckout(variantId, 1);
        if (checkoutUrl) {
          window.location.href = checkoutUrl;
          return;
        }
      }
      
      // Dynamic simulated fallback for local/mock development
      setTimeout(() => {
        alert(
          `Checkout Redirect Simulated!\n\nSelection Details:\n- Size: ${size}\n- Depth: ${depth}\n- color: ${color}\n- price: ${price}\n\nLive Storefront API redirect completes automatically when valid environment keys are set.`
        );
        setIsConnecting(false);
      }, 1000);
    } catch (err) {
      console.error("Checkout process failed", err);
      setIsConnecting(false);
    }
  };

  return (
    <main className="relative min-h-screen">
      <Header />

      {/* Global Fixed Full-screen 3D Canvas element.
          Layers in the background of Hero/Material and matches side alignment in configurator. */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        {/* Enable pointer events on the canvas so users can touch/interact with the 3D model */}
        <div className="w-full h-full pointer-events-auto">
          <CanvasContainer
            size={size}
            depth={depth}
            color={color}
            mobileOptimized={mobileOptimized}
          />
        </div>
      </div>

      {/* Page Content Layers (Transparent scroll layers over the fixed background) */}
      <div className="relative z-10 pointer-events-none">
        
        {/* Section 1: Hero design introduction */}
        <Hero />

        {/* Section 2: Material recycled plastic details */}
        <MaterialHero />

        {/* Section 3: Curated Configured Sets Showcase */}
        <CuratedSets
          onSelectPreset={(sizePreset, depthPreset, colorPreset) => {
            setSize(sizePreset);
            setDepth(depthPreset);
            setColor(colorPreset);
          }}
        />

        {/* Section 4: Product Configurator Interface */}
        <section
          id="configurator"
          className="min-h-screen flex flex-col md:flex-row items-stretch justify-end pointer-events-none"
        >
          {/* Transparent left-side spacer allowing the 3D canvas to display clearly */}
          <div className="flex-1 min-h-[50vh] md:min-h-0 pointer-events-none" />

          {/* Solid sidebar control panel */}
          <div className="w-full md:w-[480px] bg-white dark:bg-zinc-950 pointer-events-auto shadow-2xl relative z-10">
            <ConfigPanel
              activeSize={size}
              setActiveSize={setSize}
              activeDepth={depth}
              setActiveDepth={setDepth}
              activeColor={color}
              setActiveColor={setColor}
              price={price}
              isConnecting={isConnecting}
              onCheckout={handleCheckout}
            />
          </div>
        </section>

      </div>
    </main>
  );
}
