import { Room } from "@/components/house/Room";
import { Bookshelf, Plant, Rug } from "@/components/house/furniture";
import { HOUSE_LAYOUT } from "@/utils/houseLayout";
import { palette } from "@/utils/palette";

/** Sala: sofá, televisión, planta y librero. */
export function LivingRoom() {
  return (
    <Room layout={HOUSE_LAYOUT.livingRoom}>
      {/* Sofá */}
      <group position={[-0.3, 0, 1.2]} rotation={[0, Math.PI, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.32, 0]}>
          <boxGeometry args={[2.1, 0.5, 0.9]} />
          <meshStandardMaterial color={palette.sofaBlue} roughness={1} />
        </mesh>
        <mesh castShadow position={[0, 0.72, -0.38]}>
          <boxGeometry args={[2.1, 0.66, 0.22]} />
          <meshStandardMaterial color={palette.sofaBlue} roughness={1} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} castShadow position={[s * 1.0, 0.5, 0]}>
            <boxGeometry args={[0.22, 0.44, 0.9]} />
            <meshStandardMaterial color={palette.sofaBlue} roughness={1} />
          </mesh>
        ))}
        {/* Cojines */}
        <mesh castShadow position={[-0.5, 0.62, -0.2]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.42, 0.42, 0.14]} />
          <meshStandardMaterial color={palette.pillow} roughness={1} />
        </mesh>
        <mesh castShadow position={[0.5, 0.62, -0.2]} rotation={[0.28, 0, -0.1]}>
          <boxGeometry args={[0.42, 0.42, 0.14]} />
          <meshStandardMaterial color={palette.rugRose} roughness={1} />
        </mesh>
      </group>

      {/* TV sobre mueble */}
      <group position={[-0.3, 0, -2.1]}>
        <mesh castShadow receiveShadow position={[0, 0.25, 0]}>
          <boxGeometry args={[1.7, 0.5, 0.45]} />
          <meshStandardMaterial color={palette.wood} />
        </mesh>
        <mesh castShadow position={[0, 0.95, 0]}>
          <boxGeometry args={[1.5, 0.85, 0.08]} />
          <meshStandardMaterial color={palette.dark} />
        </mesh>
        <mesh position={[0, 0.95, 0.045]}>
          <boxGeometry args={[1.38, 0.73, 0.01]} />
          <meshStandardMaterial
            color={palette.screen}
            emissive={palette.screen}
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>

      {/* Librero y planta */}
      <Bookshelf position={[1.95, 0, -1.2]} rotationY={-Math.PI / 2} />
      <Plant position={[1.95, 0, 1.6]} scale={1.15} />

      {/* Alfombra */}
      <Rug position={[-0.3, 0, -0.4]} radius={1.3} color={palette.sage} />
    </Room>
  );
}
