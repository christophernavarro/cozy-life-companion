import type { RoomId } from "@/types";

/**
 * Distribución física de la casa (estilo cutaway de dos pisos).
 * Posiciones en unidades de mundo, origen en el centro de la casa.
 * El personaje usará estas mismas posiciones para moverse entre habitaciones.
 */

export interface RoomLayout {
  id: RoomId;
  name: string;
  /** Centro de la habitación [x, z]. */
  position: [number, number];
  /** Tamaño [ancho, profundidad]. */
  size: [number, number];
  /** Piso: 0 = planta baja, 1 = planta alta. */
  floor: 0 | 1;
}

export const ROOM_SIZE = 5.6;
export const FLOOR_HEIGHT = 2.9;
export const WALL_THICKNESS = 0.18;
/** Altura total de los muros exteriores (dos pisos). */
export const WALL_TOP = 5.9;

const S = ROOM_SIZE;

/** Elevación (y) del suelo de un piso. */
export function floorElevation(floor: 0 | 1): number {
  return floor * FLOOR_HEIGHT;
}

/**
 * Casa de 3 habitaciones por piso, de una habitación de profundidad.
 * Planta baja: sala, cocina y hall con escalera.
 * Planta alta: dormitorio, baño y escritorio.
 */
export const HOUSE_LAYOUT: Record<RoomId, RoomLayout> = {
  livingRoom: {
    id: "livingRoom",
    name: "Sala",
    position: [-S, 0],
    size: [S, S],
    floor: 0,
  },
  kitchen: {
    id: "kitchen",
    name: "Cocina",
    position: [0, 0],
    size: [S, S],
    floor: 0,
  },
  bedroom: {
    id: "bedroom",
    name: "Dormitorio",
    position: [-S, 0],
    size: [S, S],
    floor: 1,
  },
  bathroom: {
    id: "bathroom",
    name: "Baño",
    position: [0, 0],
    size: [S, S],
    floor: 1,
  },
  office: {
    id: "office",
    name: "Escritorio",
    position: [S, 0],
    size: [S, S],
    floor: 1,
  },
};

/** Ancho y profundidad totales de la casa. */
export const HOUSE_WIDTH = S * 3;
export const HOUSE_DEPTH = S;

/** Hall de entrada con la escalera (planta baja, derecha). */
export const HALL_POSITION: [number, number] = [S, 0];
