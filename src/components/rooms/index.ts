import type { ComponentType } from "react";
import type { RoomId } from "@/types";
import { Bedroom } from "./Bedroom";
import { Kitchen } from "./Kitchen";
import { LivingRoom } from "./LivingRoom";
import { Bathroom } from "./Bathroom";
import { Office } from "./Office";

/**
 * Registro de habitaciones.
 * Para añadir una habitación (incluidas las premium futuras) basta con
 * crear su componente y registrarlo aquí — House las renderiza dinámicamente.
 */
export const ROOM_COMPONENTS: Record<RoomId, ComponentType> = {
  bedroom: Bedroom,
  kitchen: Kitchen,
  livingRoom: LivingRoom,
  bathroom: Bathroom,
  office: Office,
};
