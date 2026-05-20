"use client";

import { OrbitControls } from "@react-three/drei";

export default function Scene() {
  return (
    <>
      {/* Soft natural ambient lighting */}
      <ambientLight intensity={0.5} />

      {/* Primary key light creating premium contours and shadows */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Front fill light to keep product face brightly illuminated */}
      <directionalLight
        position={[0, 0, 4]}
        intensity={0.9}
      />

      {/* Subtle fill light to soften dark shadows */}
      <directionalLight
        position={[-5, 3, -2]}
        intensity={0.4}
      />

      {/* Studio rim/accent light for futuristic silhouettes */}
      <pointLight
        position={[0, -4, 3]}
        intensity={0.6}
        color="#2e66ff"
      />

      {/* Constrained camera controls to keep the interaction premium */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={1.5}
        maxDistance={5.0}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}
