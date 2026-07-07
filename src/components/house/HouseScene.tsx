"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import { palette } from "@/utils/palette";
import { House } from "./House";

/**
 * Escena 3D principal: cielo cálido, luces suaves y la casa.
 * Componente de solo presentación — sin lógica de negocio.
 */
export function HouseScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [14, 9, 18], fov: 42 }}
      dpr={[1, 2]}
      className="h-full w-full"
    >
      <color attach="background" args={[palette.cream]} />
      <fog attach="fog" args={[palette.cream, 40, 70]} />

      {/* Luz ambiente cálida */}
      <ambientLight color={palette.ambient} intensity={0.6} />
      <hemisphereLight
        color={palette.sunLight}
        groundColor={palette.woodDark}
        intensity={0.35}
      />

      {/* Sol de la tarde */}
      <directionalLight
        castShadow
        position={[11, 16, 9]}
        color={palette.sunLight}
        intensity={1.4}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-17}
        shadow-camera-right={17}
        shadow-camera-top={17}
        shadow-camera-bottom={-17}
        shadow-bias={-0.0004}
      />

      <Suspense fallback={null}>
        <House />
      </Suspense>

      <OrbitControls
        target={[0, 2.7, 0]}
        enableDamping
        dampingFactor={0.06}
        enablePan={false}
        minDistance={9}
        maxDistance={30}
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={0.3}
      />
    </Canvas>
  );
}
