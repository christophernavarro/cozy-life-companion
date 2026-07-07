import { palette } from "@/utils/palette";

/**
 * Muebles low poly reutilizables entre habitaciones.
 * Todas las posiciones son relativas al centro de la habitación.
 * Solo geometría — nada de lógica.
 */

interface AtProps {
  position?: [number, number, number];
  rotationY?: number;
}

export function Rug({
  position = [0, 0, 0],
  radius = 1.1,
  color = palette.rugRose,
}: AtProps & { radius?: number; color?: string }) {
  return (
    <mesh receiveShadow position={[position[0], 0.02, position[2]]}>
      <cylinderGeometry args={[radius, radius, 0.04, 24]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
  );
}

export function Lamp({ position = [0, 0, 0] }: AtProps) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.1, 12]} />
        <meshStandardMaterial color={palette.woodDark} />
      </mesh>
      <mesh castShadow position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 1, 8]} />
        <meshStandardMaterial color={palette.woodDark} />
      </mesh>
      <mesh castShadow position={[0, 1.12, 0]}>
        <coneGeometry args={[0.26, 0.3, 12, 1, true]} />
        <meshStandardMaterial color={palette.pillow} />
      </mesh>
      <pointLight position={[0, 1.05, 0]} color={palette.sunLight} intensity={0.5} distance={3.5} />
    </group>
  );
}

export function Table({
  position = [0, 0, 0],
  width = 1.4,
  depth = 0.9,
  height = 0.75,
}: AtProps & { width?: number; depth?: number; height?: number }) {
  const legX = width / 2 - 0.08;
  const legZ = depth / 2 - 0.08;
  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, height, 0]}>
        <boxGeometry args={[width, 0.07, depth]} />
        <meshStandardMaterial color={palette.wood} roughness={0.8} />
      </mesh>
      {[
        [-legX, -legZ],
        [legX, -legZ],
        [-legX, legZ],
        [legX, legZ],
      ].map(([lx, lz], i) => (
        <mesh key={i} castShadow position={[lx!, height / 2, lz!]}>
          <boxGeometry args={[0.09, height, 0.09]} />
          <meshStandardMaterial color={palette.woodDark} />
        </mesh>
      ))}
    </group>
  );
}

export function Chair({
  position = [0, 0, 0],
  rotationY = 0,
  color = palette.woodLight,
}: AtProps & { color?: string }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.42, 0.06, 0.42]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh castShadow position={[0, 0.75, -0.18]}>
        <boxGeometry args={[0.42, 0.55, 0.06]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {[
        [-0.16, -0.16],
        [0.16, -0.16],
        [-0.16, 0.16],
        [0.16, 0.16],
      ].map(([lx, lz], i) => (
        <mesh key={i} castShadow position={[lx!, 0.21, lz!]}>
          <boxGeometry args={[0.06, 0.42, 0.06]} />
          <meshStandardMaterial color={palette.woodDark} />
        </mesh>
      ))}
    </group>
  );
}

export function Plant({ position = [0, 0, 0], scale = 1 }: AtProps & { scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.2, 0.26, 0.44, 10]} />
        <meshStandardMaterial color={palette.terracotta} />
      </mesh>
      <mesh castShadow position={[0, 0.62, 0]}>
        <sphereGeometry args={[0.3, 10, 8]} />
        <meshStandardMaterial color={palette.leaf} roughness={1} />
      </mesh>
      <mesh castShadow position={[0.16, 0.86, 0.05]}>
        <sphereGeometry args={[0.2, 10, 8]} />
        <meshStandardMaterial color={palette.moss} roughness={1} />
      </mesh>
      <mesh castShadow position={[-0.15, 0.82, -0.08]}>
        <sphereGeometry args={[0.17, 10, 8]} />
        <meshStandardMaterial color={palette.leaf} roughness={1} />
      </mesh>
    </group>
  );
}

const BOOK_COLORS = [palette.terracotta, palette.moss, palette.sofaBlue, palette.rugRose];

export function Bookshelf({
  position = [0, 0, 0],
  rotationY = 0,
  width = 1.2,
  height = 1.7,
}: AtProps & { width?: number; height?: number }) {
  const shelves = [0.42, 0.85, 1.28];
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Estructura */}
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, 0.32]} />
        <meshStandardMaterial color={palette.wood} />
      </mesh>
      {/* Libros: filas de cajitas de colores */}
      {shelves.map((y, row) =>
        [-0.35, -0.12, 0.11, 0.34].map((x, i) => (
          <mesh key={`${row}-${i}`} castShadow position={[x * (width / 1.2), y, 0.17]}>
            <boxGeometry args={[0.14, 0.3, 0.05]} />
            <meshStandardMaterial color={BOOK_COLORS[(row + i) % BOOK_COLORS.length]} />
          </mesh>
        ))
      )}
    </group>
  );
}
