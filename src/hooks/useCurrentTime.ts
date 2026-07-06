"use client";

import { useEffect, useState } from "react";

/**
 * Hora real del dispositivo, actualizada cada `intervalMs`.
 * Regla del proyecto: NUNCA usar un reloj interno — siempre new Date().
 */
export function useCurrentTime(intervalMs = 1000): Date {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
