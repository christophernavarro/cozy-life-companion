import { Room } from "@/components/house/Room";
import { Chair, Table } from "@/components/house/furniture";
import { HOUSE_LAYOUT } from "@/utils/houseLayout";
import { palette } from "@/utils/palette";

/** Cocina: refrigerador, cocina/estufa, mesa y sillas. */
export function Kitchen() {
  return (
    <Room layout={HOUSE_LAYOUT.kitchen} floorColor={palette.wallPeach}>
      {/* Refrigerador */}
      <group position={[-2.1, 0, -1.9]}>
        <mesh castShadow receiveShadow position={[0, 0.95, 0]}>
          <boxGeometry args={[0.8, 1.9, 0.75]} />
          <meshStandardMaterial color={palette.white} roughness={0.5} />
        </mesh>
        <mesh position={[0.32, 1.2, 0.39]}>
          <boxGeometry args={[0.06, 0.5, 0.05]} />
          <meshStandardMaterial color={palette.grayWarm} />
        </mesh>
      </group>

      {/* Mueble de cocina + estufa */}
      <group position={[-0.4, 0, -2.15]}>
        <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
          <boxGeometry args={[2.4, 0.9, 0.7]} />
          <meshStandardMaterial color={palette.sage} />
        </mesh>
        <mesh position={[0, 0.93, 0]}>
          <boxGeometry args={[2.45, 0.06, 0.75]} />
          <meshStandardMaterial color={palette.woodDark} />
        </mesh>
        {/* Hornillas */}
        {[-0.7, -0.25].map((x) =>
          [-0.15, 0.18].map((z, i) => (
            <mesh key={`${x}-${i}`} position={[x, 0.97, z]}>
              <cylinderGeometry args={[0.11, 0.11, 0.03, 12]} />
              <meshStandardMaterial color={palette.dark} />
            </mesh>
          ))
        )}
        {/* Lavaplatos */}
        <mesh position={[0.75, 0.965, 0]}>
          <boxGeometry args={[0.55, 0.03, 0.4]} />
          <meshStandardMaterial color={palette.metal} metalness={0.4} roughness={0.4} />
        </mesh>
      </group>

      {/* Mesa con sillas */}
      <Table position={[0.9, 0, 0.9]} width={1.3} depth={1.3} />
      <Chair position={[0.9, 0, 0.05]} rotationY={Math.PI} />
      <Chair position={[0.9, 0, 1.75]} />
      <Chair position={[0.05, 0, 0.9]} rotationY={-Math.PI / 2} />
      <Chair position={[1.75, 0, 0.9]} rotationY={Math.PI / 2} />
    </Room>
  );
}
