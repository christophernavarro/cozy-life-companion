import { Room } from "@/components/house/Room";
import { Lamp, Rug } from "@/components/house/furniture";
import { HOUSE_LAYOUT } from "@/utils/houseLayout";
import { palette } from "@/utils/palette";

/** Dormitorio: cama, lámpara, clóset, ventana y alfombra. */
export function Bedroom() {
  return (
    <Room layout={HOUSE_LAYOUT.bedroom} floorColor={palette.woodLight}>
      {/* Cama */}
      <group position={[-1.2, 0, -1.5]}>
        <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
          <boxGeometry args={[1.4, 0.4, 2.2]} />
          <meshStandardMaterial color={palette.wood} />
        </mesh>
        <mesh castShadow position={[0, 0.5, 0]}>
          <boxGeometry args={[1.3, 0.22, 2.1]} />
          <meshStandardMaterial color={palette.white} roughness={1} />
        </mesh>
        {/* Manta */}
        <mesh castShadow position={[0, 0.53, 0.45]}>
          <boxGeometry args={[1.32, 0.2, 1.15]} />
          <meshStandardMaterial color={palette.blanket} roughness={1} />
        </mesh>
        {/* Almohada */}
        <mesh castShadow position={[0, 0.66, -0.8]}>
          <boxGeometry args={[0.75, 0.16, 0.4]} />
          <meshStandardMaterial color={palette.pillow} roughness={1} />
        </mesh>
        {/* Cabecera */}
        <mesh castShadow position={[0, 0.75, -1.13]}>
          <boxGeometry args={[1.4, 1.1, 0.12]} />
          <meshStandardMaterial color={palette.woodDark} />
        </mesh>
      </group>

      {/* Mesita + lámpara */}
      <mesh castShadow position={[0.05, 0.28, -2.2]}>
        <boxGeometry args={[0.5, 0.56, 0.5]} />
        <meshStandardMaterial color={palette.woodLight} />
      </mesh>
      <group position={[0.05, 0.56, -2.2]} scale={0.62}>
        <Lamp />
      </group>

      {/* Clóset */}
      <group position={[1.9, 0, -1.6]}>
        <mesh castShadow receiveShadow position={[0, 1, 0]}>
          <boxGeometry args={[1.1, 2, 0.6]} />
          <meshStandardMaterial color={palette.wood} />
        </mesh>
        {/* Puertas */}
        <mesh position={[-0.26, 1, 0.31]}>
          <boxGeometry args={[0.48, 1.9, 0.03]} />
          <meshStandardMaterial color={palette.woodLight} />
        </mesh>
        <mesh position={[0.26, 1, 0.31]}>
          <boxGeometry args={[0.48, 1.9, 0.03]} />
          <meshStandardMaterial color={palette.woodLight} />
        </mesh>
      </group>

      {/* Ventana (marco sobre la pared trasera) */}
      <group position={[-1.2, 1.55, -2.72]}>
        <mesh>
          <boxGeometry args={[1.2, 1, 0.08]} />
          <meshStandardMaterial color={palette.woodDark} />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[1.05, 0.85, 0.08]} />
          <meshStandardMaterial
            color={palette.water}
            emissive={palette.sunLight}
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      {/* Alfombra */}
      <Rug position={[0.4, 0, 0.8]} radius={1.15} />
    </Room>
  );
}
