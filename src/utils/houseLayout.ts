import type { RoomId } from "@/types";

/**
 * Distribución física de la casa.
 * Posiciones en unidades de mundo (metros aprox.), origen en el centro de la casa.
 * El personaje usará estas mismas posiciones para moverse entre habitaciones.
 */

export interface RoomLayout {
  id: RoomId;
  name: string;
  /** Centro de la habitación [x, z]. */
  position: [number, number];
  /** Tamaño [ancho, profundidad]. */
  size: [number, number];
}

export const ROOM_SIZE = 5.6;
export const WALL_HEIGHT = 2.6;
export const WALL_THICKNESS = 0.18;

const S = ROOM_SIZE;

/** Casa de 3x2 habitaciones (la sexta celda es el hall de entrada). */
export const HOUSE_LAYOUT: Record<RoomId, RoomLayout> = {
  bedroom: {
    id: "bedroom",
    name: "Dormitorio",
    position: [-S, -S / 2],
    size: [S, S],
  },
  bathroom: {
    id: "bathroom",
    name: "Baño",
    position: [0, -S / 2],
    size: [S, S],
  },
  office: {
    id: "office",
    name: "Escritorio",
    position: [S, -S / 2],
    size: [S, S],
  },
  livingRoom: {
    id: "livingRoom",
    name: "Sala",
    position: [-S, S / 2],
    size: [S, S],
  },
  kitchen: {
    id: "kitchen",
    name: "Cocina",
    position: [0, S / 2],
    size: [S, S],
  },
};

/** Ancho y profundidad totales de la casa. */
export const HOUSE_WIDTH = S * 3;
export const HOUSE_DEPTH = S * 2;

/** Punto de entrada del hall (celda libre, frente-derecha). */
export const HALL_POSITION: [number, number] = [S, S / 2];
