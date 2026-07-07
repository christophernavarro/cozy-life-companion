import { Room } from "@/components/house/Room";
import { HOUSE_LAYOUT } from "@/utils/houseLayout";
import { palette } from "@/utils/palette";

/** Baño: ducha, espejo y lavamanos. */
export function Bathroom() {
  return (
    <Room layout={HOUSE_LAYOUT.bathroom} floorColor={palette.white}>
      {/* Ducha */}
      <group position={[-1.7, 0, -1.7]}>
        {/* Base */}
        <mesh receiveShadow position={[0, 0.06, 0]}>
          <boxGeometry args={[1.5, 0.12, 1.5]} />
          <meshStandardMaterial color={palette.water} />
        </mesh>
        {/* Mamparas de vidrio */}
        <mesh position={[0.72, 1.05, 0]}>
          <boxGeometry args={[0.05, 2, 1.5]} />
          <meshStandardMaterial color={palette.water} transparent opacity={0.28} />
        </mesh>
        <mesh position={[0, 1.05, 0.72]}>
          <boxGeometry args={[1.5, 2, 0.05]} />
          <meshStandardMaterial color={palette.water} transparent opacity={0.28} />
        </mesh>
        {/* Regadera */}
        <mesh castShadow position={[-0.55, 2.02, -0.55]}>
          <cylinderGeometry args={[0.16, 0.16, 0.05, 12]} />
          <meshStandardMaterial color={palette.metal} metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[-0.55, 1.75, -0.68]} rotation={[0.5, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.6, 8]} />
          <meshStandardMaterial color={palette.metal} metalness={0.5} roughness={0.35} />
        </mesh>
      </group>

      {/* Lavamanos */}
      <group position={[1.5, 0, -2.15]}>
        <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 0.84, 10]} />
          <meshStandardMaterial color={palette.white} />
        </mesh>
        <mesh castShadow position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.34, 0.26, 0.18, 14]} />
          <meshStandardMaterial color={palette.white} />
        </mesh>
        {/* Grifo */}
        <mesh position={[0, 1.06, -0.2]}>
          <boxGeometry args={[0.05, 0.18, 0.05]} />
          <meshStandardMaterial color={palette.metal} metalness={0.5} roughness={0.35} />
        </mesh>
      </group>

      {/* Espejo sobre el lavamanos */}
      <group position={[1.5, 1.65, -2.72]}>
        <mesh>
          <cylinderGeometry args={[0.45, 0.45, 0.06, 20]} />
          <meshStandardMaterial color={palette.wood} />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.05, 20]} />
          <meshStandardMaterial
            color={palette.water}
            metalness={0.6}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Alfombrita de baño */}
      <mesh receiveShadow position={[0.2, 0.02, 0.6]}>
        <boxGeometry args={[1.1, 0.04, 0.7]} />
        <meshStandardMaterial color={palette.sage} roughness={1} />
      </mesh>
    </Room>
  );
}
