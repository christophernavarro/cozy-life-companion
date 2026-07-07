import { palette } from "@/utils/palette";
import {
  HALL_POSITION,
  HOUSE_DEPTH,
  HOUSE_WIDTH,
  ROOM_SIZE,
  WALL_HEIGHT,
  WALL_THICKNESS,
} from "@/utils/houseLayout";
import { ROOM_COMPONENTS } from "@/components/rooms";
import { Plant, Rug } from "./furniture";

const HW = HOUSE_WIDTH / 2; // 8.4
const HD = HOUSE_DEPTH / 2; // 5.6
const DIVIDER_HEIGHT = 1.05;

/** Pared alineada a los ejes entre dos puntos [x,z]. */
function Wall({
  from,
  to,
  height = WALL_HEIGHT,
  color = palette.wallCream,
}: {
  from: [number, number];
  to: [number, number];
  height?: number;
  color?: string;
}) {
  const cx = (from[0] + to[0]) / 2;
  const cz = (from[1] + to[1]) / 2;
  const lx = Math.abs(to[0] - from[0]);
  const lz = Math.abs(to[1] - from[1]);
  return (
    <mesh
      castShadow
      receiveShadow
      position={[cx, height / 2, cz]}
    >
      <boxGeometry
        args={[
          Math.max(lx, WALL_THICKNESS),
          height,
          Math.max(lz, WALL_THICKNESS),
        ]}
      />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
}

/** Divisiones internas bajas, con vanos de puerta para el personaje. */
function Dividers() {
  const g = 0.7; // medio vano
  const segments: Array<{ from: [number, number]; to: [number, number] }> = [
    // Vertical x = -2.8 (puertas al centro de cada fila)
    { from: [-2.8, -HD], to: [-2.8, -2.8 - g] },
    { from: [-2.8, -2.8 + g], to: [-2.8, 0] },
    { from: [-2.8, 0], to: [-2.8, 2.8 - g] },
    { from: [-2.8, 2.8 + g], to: [-2.8, HD] },
    // Vertical x = +2.8
    { from: [2.8, -HD], to: [2.8, -2.8 - g] },
    { from: [2.8, -2.8 + g], to: [2.8, 0] },
    { from: [2.8, 0], to: [2.8, 2.8 - g] },
    { from: [2.8, 2.8 + g], to: [2.8, HD] },
    // Horizontal z = 0 (puertas al centro de cada columna)
    { from: [-HW, 0], to: [-5.6 - g, 0] },
    { from: [-5.6 + g, 0], to: [-g, 0] },
    { from: [g, 0], to: [5.6 - g, 0] },
    { from: [5.6 + g, 0], to: [HW, 0] },
  ];
  return (
    <>
      {segments.map((s, i) => (
        <Wall key={i} from={s.from} to={s.to} height={DIVIDER_HEIGHT} color={palette.wallPeach} />
      ))}
    </>
  );
}

/**
 * La casa completa: terreno, plataforma, paredes estilo dollhouse
 * (norte y oeste altas, resto bajas) y las habitaciones registradas.
 */
export function House() {
  return (
    <group>
      {/* Terreno */}
      <mesh receiveShadow position={[0, -0.45, 0]}>
        <cylinderGeometry args={[21, 23, 0.5, 48]} />
        <meshStandardMaterial color={palette.moss} roughness={1} />
      </mesh>

      {/* Plataforma de madera */}
      <mesh receiveShadow position={[0, -0.19, 0]}>
        <boxGeometry args={[HOUSE_WIDTH + 0.8, 0.42, HOUSE_DEPTH + 0.8]} />
        <meshStandardMaterial color={palette.platform} roughness={0.9} />
      </mesh>

      {/* Paredes exteriores altas (fondo e izquierda) */}
      <Wall from={[-HW, -HD]} to={[HW, -HD]} />
      <Wall from={[-HW, -HD]} to={[-HW, HD]} />
      {/* Bordes bajos (frente y derecha) para no tapar la vista */}
      <Wall from={[-HW, HD]} to={[HW, HD]} height={0.42} />
      <Wall from={[HW, -HD]} to={[HW, HD]} height={0.42} />

      <Dividers />

      {/* Habitaciones registradas */}
      {Object.values(ROOM_COMPONENTS).map((RoomComponent, i) => (
        <RoomComponent key={i} />
      ))}

      {/* Hall de entrada (celda libre) */}
      <group position={[HALL_POSITION[0], 0, HALL_POSITION[1]]}>
        <mesh receiveShadow position={[0, -0.09, 0]}>
          <boxGeometry args={[ROOM_SIZE - 0.06, 0.18, ROOM_SIZE - 0.06]} />
          <meshStandardMaterial color={palette.floorWood} roughness={0.9} />
        </mesh>
        <Rug position={[0, 0, 1.6]} radius={0.8} color={palette.terracotta} />
        <Plant position={[2, 0, 0.2]} />
        <Plant position={[-1.8, 0, 2.2]} scale={0.8} />
      </group>
    </group>
  );
}
