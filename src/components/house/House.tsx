"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { palette } from "@/utils/palette";
import {
  FLOOR_HEIGHT,
  HALL_POSITION,
  HOUSE_DEPTH,
  HOUSE_WIDTH,
  ROOM_SIZE,
  WALL_THICKNESS,
  WALL_TOP,
} from "@/utils/houseLayout";
import { ROOM_COMPONENTS } from "@/components/rooms";
import { Plant, Rug } from "./furniture";

const HW = HOUSE_WIDTH / 2; // 8.4
const HD = HOUSE_DEPTH / 2; // 2.8
const ROOF_RISE = 2.5;
const OVERHANG = 0.7;

/** Ventana cálida sobre la pared trasera. */
function BackWindow({ x, y }: { x: number; y: number }) {
  return (
    <group position={[x, y, -HD + WALL_THICKNESS / 2 + 0.03]}>
      <mesh>
        <boxGeometry args={[1.15, 1, 0.08]} />
        <meshStandardMaterial color={palette.woodDark} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[1, 0.85, 0.08]} />
        <meshStandardMaterial
          color={palette.windowGlow}
          emissive={palette.windowGlow}
          emissiveIntensity={0.45}
        />
      </mesh>
      {/* Cruceta */}
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[0.05, 0.85, 0.03]} />
        <meshStandardMaterial color={palette.woodDark} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[1, 0.05, 0.03]} />
        <meshStandardMaterial color={palette.woodDark} />
      </mesh>
    </group>
  );
}

/** Árbol low poly. */
function Tree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.18, 0.26, 1.4, 8]} />
        <meshStandardMaterial color={palette.woodDark} />
      </mesh>
      <mesh castShadow position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.95, 10, 8]} />
        <meshStandardMaterial color={palette.leaf} roughness={1} />
      </mesh>
      <mesh castShadow position={[0.5, 2.35, 0.15]}>
        <sphereGeometry args={[0.55, 10, 8]} />
        <meshStandardMaterial color={palette.moss} roughness={1} />
      </mesh>
      <mesh castShadow position={[-0.5, 2.3, -0.1]}>
        <sphereGeometry args={[0.5, 10, 8]} />
        <meshStandardMaterial color={palette.moss} roughness={1} />
      </mesh>
    </group>
  );
}

/** Guirnalda de luces bajo el alero frontal. */
function StringLights() {
  const bulbs = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        x: -HW + 0.2 + i * ((HOUSE_WIDTH - 0.4) / 17),
        y: WALL_TOP - 0.25 + (i % 2 === 0 ? 0 : -0.16),
      })),
    []
  );
  return (
    <group>
      {bulbs.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, HD + 0.18]}>
          <sphereGeometry args={[0.075, 8, 8]} />
          <meshStandardMaterial
            color={palette.stringLight}
            emissive={palette.stringLight}
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Escalera del hall: planta baja → planta alta. */
function Stairs() {
  const steps = 8;
  const rise = FLOOR_HEIGHT / steps;
  const run = (HOUSE_DEPTH - 0.9) / steps;
  return (
    <group position={[HALL_POSITION[0] + 1.85, 0, 0]}>
      {Array.from({ length: steps }, (_, i) => (
        <mesh
          key={i}
          castShadow
          receiveShadow
          position={[0, ((i + 1) * rise) / 2, HD - 0.6 - run / 2 - i * run]}
        >
          <boxGeometry args={[1.3, (i + 1) * rise, run]} />
          <meshStandardMaterial color={palette.wood} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

/** Techo a dos aguas (prisma extruido) + chimenea. */
function Roof() {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-(HD + OVERHANG), 0);
    s.lineTo(HD + OVERHANG, 0);
    s.lineTo(0, ROOF_RISE);
    s.closePath();
    return s;
  }, []);

  return (
    <group position={[0, WALL_TOP, 0]}>
      <mesh
        castShadow
        position={[-(HW + OVERHANG), 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <extrudeGeometry
          args={[shape, { depth: HOUSE_WIDTH + OVERHANG * 2, bevelEnabled: false }]}
        />
        <meshStandardMaterial color={palette.roof} roughness={0.9} />
      </mesh>
      {/* Cumbrera */}
      <mesh castShadow position={[0, ROOF_RISE + 0.04, 0]}>
        <boxGeometry args={[HOUSE_WIDTH + OVERHANG * 2 + 0.1, 0.14, 0.3]} />
        <meshStandardMaterial color={palette.roofDark} />
      </mesh>
      {/* Chimenea */}
      <group position={[4.6, ROOF_RISE * 0.55, -1]}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 1.9, 0.8]} />
          <meshStandardMaterial color={palette.brick} roughness={1} />
        </mesh>
        <mesh castShadow position={[0, 1.02, 0]}>
          <boxGeometry args={[0.95, 0.18, 0.95]} />
          <meshStandardMaterial color={palette.stone} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * La casa completa estilo cutaway: jardín, dos pisos abiertos al frente,
 * techo a dos aguas, escalera, ventanas cálidas y guirnalda de luces.
 */
export function House() {
  return (
    <group>
      {/* Terreno */}
      <mesh receiveShadow position={[0, -0.45, 0]}>
        <cylinderGeometry args={[20, 22, 0.5, 48]} />
        <meshStandardMaterial color={palette.moss} roughness={1} />
      </mesh>

      {/* Base de la casa */}
      <mesh receiveShadow position={[0, -0.19, 0]}>
        <boxGeometry args={[HOUSE_WIDTH + 0.9, 0.42, HOUSE_DEPTH + 0.9]} />
        <meshStandardMaterial color={palette.stone} roughness={0.95} />
      </mesh>

      {/* Pared trasera (dos pisos) */}
      <mesh castShadow receiveShadow position={[0, WALL_TOP / 2, -HD]}>
        <boxGeometry args={[HOUSE_WIDTH, WALL_TOP, WALL_THICKNESS]} />
        <meshStandardMaterial color={palette.wallCream} roughness={0.95} />
      </mesh>

      {/* Paredes laterales */}
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          castShadow
          receiveShadow
          position={[s * HW, WALL_TOP / 2, 0]}
        >
          <boxGeometry args={[WALL_THICKNESS, WALL_TOP, HOUSE_DEPTH]} />
          <meshStandardMaterial color={palette.wallCream} roughness={0.95} />
        </mesh>
      ))}

      {/* Losa entre pisos */}
      <mesh castShadow receiveShadow position={[0, FLOOR_HEIGHT - 0.18, 0]}>
        <boxGeometry args={[HOUSE_WIDTH, 0.22, HOUSE_DEPTH]} />
        <meshStandardMaterial color={palette.woodDark} roughness={0.9} />
      </mesh>

      {/* Divisiones interiores con puerta (por piso) */}
      {([0, 1] as const).map((floor) =>
        [-2.8, 2.8].map((x) => (
          <group key={`${floor}-${x}`}>
            <mesh
              castShadow
              receiveShadow
              position={[x, floor * FLOOR_HEIGHT + 1.25, -HD / 2 - 0.35]}
            >
              <boxGeometry args={[WALL_THICKNESS, 2.5, HD - 0.7]} />
              <meshStandardMaterial color={palette.wallPeach} roughness={0.95} />
            </mesh>
            <mesh
              castShadow
              receiveShadow
              position={[x, floor * FLOOR_HEIGHT + 1.25, HD / 2 + 0.35]}
            >
              <boxGeometry args={[WALL_THICKNESS, 2.5, HD - 0.7]} />
              <meshStandardMaterial color={palette.wallPeach} roughness={0.95} />
            </mesh>
            {/* Dintel sobre la puerta */}
            <mesh
              castShadow
              position={[x, floor * FLOOR_HEIGHT + 2.25, 0]}
            >
              <boxGeometry args={[WALL_THICKNESS, 0.5, 1.4]} />
              <meshStandardMaterial color={palette.wallPeach} roughness={0.95} />
            </mesh>
          </group>
        ))
      )}

      {/* Ventanas cálidas en la pared trasera */}
      <BackWindow x={-5.6} y={1.7} />
      <BackWindow x={0} y={1.7} />
      <BackWindow x={0} y={FLOOR_HEIGHT + 1.7} />
      <BackWindow x={5.6} y={FLOOR_HEIGHT + 1.7} />

      {/* Habitaciones registradas */}
      {Object.values(ROOM_COMPONENTS).map((RoomComponent, i) => (
        <RoomComponent key={i} />
      ))}

      {/* Hall de entrada con escalera */}
      <group position={[HALL_POSITION[0], 0, HALL_POSITION[1]]}>
        <mesh receiveShadow position={[0, -0.09, 0]}>
          <boxGeometry args={[ROOM_SIZE - 0.06, 0.18, HOUSE_DEPTH - 0.06]} />
          <meshStandardMaterial color={palette.floorWood} roughness={0.9} />
        </mesh>
        <Rug position={[-0.6, 0, 1.2]} radius={0.75} color={palette.terracotta} />
        <Plant position={[-1.9, 0, -1.9]} />
      </group>
      <Stairs />

      <Roof />
      <StringLights />

      {/* Luces interiores cálidas */}
      <pointLight position={[-2, 2.2, 0.4]} color={palette.stringLight} intensity={0.7} distance={13} />
      <pointLight position={[2, FLOOR_HEIGHT + 2.1, 0.4]} color={palette.stringLight} intensity={0.6} distance={13} />

      {/* Porche y sendero */}
      <group position={[5.6, 0, HD]}>
        <mesh receiveShadow position={[0, -0.05, 0.75]}>
          <boxGeometry args={[2.6, 0.14, 1.5]} />
          <meshStandardMaterial color={palette.wood} roughness={0.9} />
        </mesh>
        <mesh receiveShadow position={[0, -0.16, 1.75]}>
          <boxGeometry args={[2, 0.12, 0.5]} />
          <meshStandardMaterial color={palette.woodDark} roughness={0.9} />
        </mesh>
        {/* Farolitos */}
        {[-1.1, 1.1].map((x) => (
          <group key={x} position={[x, 0, 1.45]}>
            <mesh castShadow position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 1, 6]} />
              <meshStandardMaterial color={palette.dark} />
            </mesh>
            <mesh position={[0, 1.05, 0]}>
              <sphereGeometry args={[0.12, 8, 8]} />
              <meshStandardMaterial
                color={palette.stringLight}
                emissive={palette.stringLight}
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        ))}
        <pointLight position={[0, 1.2, 1.4]} color={palette.stringLight} intensity={0.5} distance={6} />
      </group>

      {/* Sendero de piedras */}
      {[3.9, 5.2, 6.5, 7.8].map((z, i) => (
        <mesh key={i} receiveShadow position={[5.6 + (i % 2 === 0 ? -0.25 : 0.25), -0.17, z]}>
          <cylinderGeometry args={[0.55, 0.55, 0.1, 10]} />
          <meshStandardMaterial color={palette.stone} roughness={1} />
        </mesh>
      ))}

      {/* Jardín */}
      <Tree position={[-11.5, 0, 1.5]} scale={1.25} />
      <Tree position={[10.8, 0, -2.5]} />
      <Tree position={[12.5, 0, 3.5]} scale={0.8} />
      <Plant position={[-9.3, 0, 3.4]} scale={1.3} />
      <Plant position={[9.6, 0, 4.2]} scale={1.1} />
      {/* Arbustos */}
      {[[-6.5, 4.2], [-3.2, 4.5], [2.8, 4.4]].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x!, 0.3, z!]}>
          <sphereGeometry args={[0.5, 10, 8]} />
          <meshStandardMaterial color={palette.sage} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}
