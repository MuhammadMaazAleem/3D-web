"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Scene from "./Scene";
import FrameModel from "./FrameModel";

interface CanvasContainerProps {
  size: "8x10" | "12x16" | "18x24" | "24x36";
  depth: "thin" | "standard" | "deep";
  color: string;
  mobileOptimized: boolean;
}

export default function CanvasContainer({
  size,
  depth,
  color,
  mobileOptimized,
}: CanvasContainerProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        // Dynamic pixel ratio optimization for mobile
        dpr={mobileOptimized ? 1 : [1, 2]}
        gl={{ antialias: true, alpha: false }}
        className="w-full h-full"
      >
        {/* Soft elegant canvas background */}
        <color attach="background" args={["#f8f8fa"]} />
        
        <Suspense fallback={null}>
          <Scene />
          <FrameModel
            size={size}
            depth={depth}
            color={color}
            mobileOptimized={mobileOptimized}
          />
        </Suspense>
      </Canvas>

      {/* Modern minimal loading hud overlay */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50/50 backdrop-blur-md z-10 transition-opacity duration-300">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <p className="text-xs uppercase tracking-widest text-text-secondary">Rendering Formaet 3D...</p>
          </div>
        </div>
      } />
    </div>
  );
}
