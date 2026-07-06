/**
 * Tipos centrales de Cozy Life Companion.
 * Toda la app debe importar sus tipos desde aquí.
 */

/** Habitaciones del MVP. Las premium se añadirán aquí en el futuro. */
export type RoomId = "bedroom" | "kitchen" | "livingRoom" | "bathroom" | "office";

/** Habitaciones premium (arquitectura preparada, NO implementadas). */
export type PremiumRoomId =
  | "gym"
  | "garden"
  | "library"
  | "workshop"
  | "terrace"
  | "petRoom";

/** Estados de animación del personaje. */
export type CharacterAnimation =
  | "idle"
  | "walk"
  | "sleep"
  | "cook"
  | "study"
  | "exercise"
  | "read"
  | "relax"
  | "clean";

/** Días de la semana para repetición de actividades. */
export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

/** Una actividad programada por el usuario. */
export interface Activity {
  id: string;
  title: string;
  /** Hora de inicio en formato HH:mm (24h). */
  startTime: string;
  /** Duración en minutos. */
  duration: number;
  /** Días en los que se repite. Vacío = una sola vez. */
  repeat: Weekday[];
  room: RoomId;
  animation: CharacterAnimation;
  icon?: string;
  color?: string;
  completed: boolean;
}

/** Apariencia personalizable del personaje. */
export interface CharacterAppearance {
  hairStyle: string;
  hairColor: string;
  outfit: string;
  accessories: string[];
}

/** Estado actual del personaje dentro de la casa. */
export interface CharacterState {
  currentRoom: RoomId;
  currentAnimation: CharacterAnimation;
  appearance: CharacterAppearance;
}

/** Definición de una habitación (para registro dinámico de habitaciones). */
export interface RoomDefinition {
  id: RoomId | PremiumRoomId;
  name: string;
  premium: boolean;
  /** Actividades permitidas en esta habitación. */
  activities: CharacterAnimation[];
}
