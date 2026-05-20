"use client";

import { useRef, useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTexture } from "@react-three/drei";

interface FrameModelProps {
  size: "8x10" | "12x16" | "18x24" | "24x36";
  depth: "thin" | "standard" | "deep";
  color?: string;
  mobileOptimized?: boolean;
}

// Convert imperial inches to 3D webgl scale
const SIZE_MAP = {
  "8x10": { width: 0.8, height: 1.0 },
  "12x16": { width: 1.2, height: 1.6 },
  "18x24": { width: 1.8, height: 2.4 },
  "24x36": { width: 2.4, height: 3.6 },
};

const DEPTH_MAP = {
  thin: 0.08,
  standard: 0.15,
  deep: 0.25,
};

export default function FrameModel({ size, depth, color = "#1a1a1e", mobileOptimized = false }: FrameModelProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Get physical scales based on options
  const { width, height } = SIZE_MAP[size] || SIZE_MAP["12x16"];
  const thickness = DEPTH_MAP[depth] || DEPTH_MAP["standard"];

  // Bar width (thickness of the frame borders, representing 2.5 inches in webgl units)
  const barWidth = 0.12;

  // 1. Create a 2D Shape representing a hollow rectangular canvas stretching frame
  const frameShape = useMemo(() => {
    const s = new THREE.Shape();
    
    // Outer rectangle (Counter-Clockwise boundary)
    s.moveTo(-width / 2, -height / 2);
    s.lineTo(width / 2, -height / 2);
    s.lineTo(width / 2, height / 2);
    s.lineTo(-width / 2, height / 2);
    s.closePath();

    // Inner rectangle hole (Clockwise boundary - cuts the hole out of the shape)
    const innerW = width - 2 * barWidth;
    const innerH = height - 2 * barWidth;

    if (innerW > 0 && innerH > 0) {
      const p = new THREE.Path();
      p.moveTo(-innerW / 2, -innerH / 2);
      p.lineTo(-innerW / 2, innerH / 2);
      p.lineTo(innerW / 2, innerH / 2);
      p.lineTo(innerW / 2, -innerH / 2);
      p.closePath();
      s.holes.push(p);
    }

    return s;
  }, [width, height, barWidth]);

  // 2. Extrude configuration settings (bevels create premium high-end light reflections)
  const extrudeSettings = useMemo(() => ({
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: mobileOptimized ? 1 : 3,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008,
  }), [thickness, mobileOptimized]);

  // Determine which image path matches the selected color finish / preset
  const texturePath = useMemo(() => {
    if (color === "#e2e8f0") return "/atlantic-mist.png";
    if (color === "#2f3e30") return "/kelp-forest.png";
    return "/ocean-charcoal.png";
  }, [color]);

  // Load the actual product artwork image as a texture
  const artworkTexture = useTexture(texturePath);

  // Register and configure GSAP ScrollTrigger
  useEffect(() => {
    if (typeof window === "undefined" || !groupRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const group = groupRef.current;
    const mm = gsap.matchMedia();

    // Desktop interactions
    mm.add("(min-width: 768px)", () => {
      // 1. Initial State (slightly below screen in Hero)
      gsap.set(group.position, { x: 0, y: -1.0, z: -0.2 });
      gsap.set(group.rotation, { x: 0.7, y: -0.5, z: 0.1 });

      // 2. Animate into view during Hero scroll
      gsap.to(group.position, {
        x: 0,
        y: 0.1,
        z: 0.4,
        scrollTrigger: {
          trigger: "#design",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(group.rotation, {
        x: 0.15,
        y: 0.25,
        z: 0,
        scrollTrigger: {
          trigger: "#design",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Zoom closer & rotate to show edge depth in MaterialHero scroll
      gsap.to(group.position, {
        x: -0.4,
        y: 0,
        z: 1.0,
        scrollTrigger: {
          trigger: "#materials",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(group.rotation, {
        x: 0.2,
        y: -0.55,
        z: 0.05,
        scrollTrigger: {
          trigger: "#materials",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Mobile interactions
    mm.add("(max-width: 767px)", () => {
      gsap.set(group.position, { x: 0, y: -0.5, z: -0.3 });
      gsap.set(group.rotation, { x: 0.5, y: -0.3, z: 0 });

      gsap.to(group.position, {
        y: 0,
        z: 0.2,
        scrollTrigger: {
          trigger: "#design",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(group.rotation, {
        x: 0.1,
        y: 0.2,
        scrollTrigger: {
          trigger: "#design",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Zoom slightly in materials section
      gsap.to(group.position, {
        z: 0.5,
        scrollTrigger: {
          trigger: "#materials",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  // Add subtle gentle rotation on load / idle animation (blends with GSAP scroll)
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t * 0.4) * 0.03;
    meshRef.current.rotation.x = Math.cos(t * 0.3) * 0.02;
  });

  // Determine if crossbracing is required (typically for sizes 18x24 and above)
  const needsHorizontalBrace = size === "18x24" || size === "24x36";
  const needsVerticalBrace = size === "24x36";

  return (
    <group ref={groupRef}>
      {/* 
        The hollow frame mesh.
        We position it at -thickness/2 along the Z axis so that the center of the 
        3D frame is aligned at (0, 0, 0) for perfect OrbitControls rotation.
      */}
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        position={[0, 0, -thickness / 2]}
      >
        <extrudeGeometry key={`${width}-${height}-${thickness}`} args={[frameShape, extrudeSettings]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.25}
          metalness={0.1}
          clearcoat={0.3}
          clearcoatRoughness={0.2}
          reflectivity={0.6}
          transmission={0.0}
          flatShading={mobileOptimized}
        />

        {/* 3. Render premium structural crossbracing for larger canvas sizes */}
        {needsHorizontalBrace && (
          <mesh position={[0, 0, thickness / 2]} castShadow receiveShadow>
            <boxGeometry
              key={`${width}-${thickness}`}
              args={[
                width - 2 * barWidth + 0.01,
                barWidth * 0.7,
                thickness * 0.8,
              ]}
            />
            <meshPhysicalMaterial
              color={color}
              roughness={0.3}
              metalness={0.1}
              clearcoat={0.1}
            />
          </mesh>
        )}

        {needsVerticalBrace && (
          <mesh position={[0, 0, thickness / 2]} castShadow receiveShadow>
            <boxGeometry
              key={`${height}-${thickness}`}
              args={[
                barWidth * 0.7,
                height - 2 * barWidth + 0.01,
                thickness * 0.8,
              ]}
            />
            <meshPhysicalMaterial
              color={color}
              roughness={0.3}
              metalness={0.1}
              clearcoat={0.1}
            />
          </mesh>
        )}

        {/* 4. Render the floating stretched canvas painting/artwork inside the frame */}
        {width - 2 * barWidth > 0.05 && height - 2 * barWidth > 0.05 && (
          <mesh position={[0, 0, thickness / 2]} castShadow receiveShadow>
            <boxGeometry
              key={`canvas-geom-${width}-${height}-${thickness}`}
              args={[
                width - 2 * barWidth - 0.015,
                height - 2 * barWidth - 0.015,
                thickness * 0.75,
              ]}
            />
            <meshPhysicalMaterial
              map={artworkTexture || undefined}
              roughness={0.7}
              metalness={0.0}
              clearcoat={0.0}
            />
          </mesh>
        )}
      </mesh>

      {/* Subtle background ambient drop shadow under the frame */}
      <mesh position={[0, 0, -thickness / 2 - 0.08]} receiveShadow>
        <planeGeometry args={[width + 0.4, height + 0.4]} />
        <shadowMaterial opacity={0.2} />
      </mesh>
    </group>
  );
}
