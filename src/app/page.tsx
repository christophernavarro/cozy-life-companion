"use client";

import dynamic from "next/dynamic";

/**
 * Página principal: la casa a pantalla completa.
 * La escena se carga sin SSR porque Three.js necesita el navegador.
 */
const HouseScene = dynamic(
  () => import("@/components/house/HouseScene").then((m) => m.HouseScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-screen w-full items-center justify-center">
        <p className="animate-pulse text-lg text-cozy-terracotta">
          Preparando la casita…
        </p>
      </div>
    ),
  }
);

export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden">
      <HouseScene />

      {/* Título flotante, mínimo y cálido */}
      <header className="pointer-events-none absolute left-6 top-6">
        <h1 className="text-2xl font-semibold tracking-tight text-cozy-wood">
          Cozy Life Companion
        </h1>
        <p className="mt-1 text-sm text-cozy-night/60">
          Fase 2 · Tu casita ya tiene habitaciones
        </p>
      </header>
    </main>
  );
}
