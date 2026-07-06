import { create } from "zustand";
import type {
  Activity,
  CharacterAnimation,
  CharacterState,
  RoomId,
} from "@/types";

/**
 * Store global de la aplicación (Zustand).
 * Solo estado y acciones — nada de lógica de presentación.
 */

interface AppState {
  character: CharacterState;
  activities: Activity[];

  // Acciones del personaje
  setRoom: (room: RoomId) => void;
  setAnimation: (animation: CharacterAnimation) => void;

  // Acciones de actividades
  addActivity: (activity: Activity) => void;
  updateActivity: (id: string, changes: Partial<Activity>) => void;
  removeActivity: (id: string) => void;
  setActivities: (activities: Activity[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  character: {
    currentRoom: "livingRoom",
    currentAnimation: "idle",
    appearance: {
      hairStyle: "default",
      hairColor: "#6b4a2f",
      outfit: "default",
      accessories: [],
    },
  },
  activities: [],

  setRoom: (room) =>
    set((state) => ({
      character: { ...state.character, currentRoom: room },
    })),

  setAnimation: (animation) =>
    set((state) => ({
      character: { ...state.character, currentAnimation: animation },
    })),

  addActivity: (activity) =>
    set((state) => ({ activities: [...state.activities, activity] })),

  updateActivity: (id, changes) =>
    set((state) => ({
      activities: state.activities.map((a) =>
        a.id === id ? { ...a, ...changes } : a
      ),
    })),

  removeActivity: (id) =>
    set((state) => ({
      activities: state.activities.filter((a) => a.id !== id),
    })),

  setActivities: (activities) => set({ activities }),
}));
