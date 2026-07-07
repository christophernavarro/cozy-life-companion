import { Room } from "@/components/house/Room";
import { Bookshelf, Chair, Lamp } from "@/components/house/furniture";
import { HOUSE_LAYOUT } from "@/utils/houseLayout";
import { palette } from "@/utils/palette";

/** Escritorio: escritorio, computador, lámpara y estantería. */
export function Office() {
  return (
    <Room layout={HOUSE_LAYOUT.office} floorColor={palette.woodLight}>
      {/* Escritorio */}
      <group position={[0.2, 0, -2]}>
        <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
          <boxGeometry args={[1.9, 0.07, 0.8]} />
          <meshStandardMaterial color={palette.wood} />
        </mesh>
        {[-0.85, 0.85].map((x) => (
          <mesh key={x} castShadow position={[x, 0.37, 0]}>
            <boxGeometry args={[0.08, 0.75, 0.7]} />
            <meshStandardMaterial color={palette.woodDark} />
          </mesh>
        ))}

        {/* Computador: monitor + teclado */}
        <group position={[0, 0.79, -0.12]}>
          <mesh castShadow position={[0, 0.42, 0]}>
            <boxGeometry args={[0.95, 0.6, 0.05]} />
            <meshStandardMaterial color={palette.dark} />
          </mesh>
          <mesh position={[0, 0.42, 0.028]}>
            <boxGeometry args={[0.86, 0.5, 0.01]} />
            <meshStandardMaterial
              color={palette.screen}
              emissive={palette.screen}
              emissiveIntensity={0.5}
            />
          </mesh>
          <mesh castShadow position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.09, 0.14, 0.12, 8]} />
            <meshStandardMaterial color={palette.dark} />
          </mesh>
          <mesh castShadow position={[0, 0.01, 0.35]}>
            <boxGeometry args={[0.6, 0.03, 0.2]} />
            <meshStandardMaterial color={palette.grayWarm} />
          </mesh>
        </group>

        {/* Lámpara de escritorio */}
        <group position={[0.75, 0.78, -0.15]} scale={0.45}>
          <Lamp />
        </group>
      </group>

      {/* Silla de escritorio */}
      <Chair position={[0.2, 0, -0.9]} rotationY={Math.PI} color={palette.terracotta} />

      {/* Estantería */}
      <Bookshelf position={[-2.05, 0, -0.6]} rotationY={Math.PI / 2} width={1.4} />

      {/* Taza de café en el escritorio */}
      <mesh castShadow position={[-0.55, 0.87, -2.0]}>
        <cylinderGeometry args={[0.06, 0.05, 0.1, 10]} />
        <meshStandardMaterial color={palette.terracotta} />
      </mesh>
    </Room>
  );
}
