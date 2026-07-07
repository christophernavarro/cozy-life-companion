import type { ReactNode } from "react";
import { palette } from "@/utils/palette";
import { floorElevation, type RoomLayout } from "@/utils/houseLayout";

interface RoomProps {
  layout: RoomLayout;
  /** Color del piso de esta habitación. */
  floorColor?: string;
  /** Muebles y decoración, posicionados relativos al centro de la habitación. */
  children?: ReactNode;
}

/**
 * Base genérica de una habitación: el piso y un contenedor para muebles.
 * Las paredes exteriores y divisiones las dibuja House para evitar duplicados.
 */
export function Room({ layout, floorColor = palette.floorWood, children }: RoomProps) {
  const [x, z] = layout.position;
  const [w, d] = layout.size;
  const y = floorElevation(layout.floor);

  return (
    <group position={[x, y, z]}>
      {/* Piso */}
      <mesh receiveShadow position={[0, -0.09, 0]}>
        <boxGeometry args={[w - 0.06, 0.18, d - 0.06]} />
        <meshStandardMaterial color={floorColor} roughness={0.9} />
      </mesh>
      {children}
    </group>
  );
}
