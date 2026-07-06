# Registro de fases

## Fase 1 — Configuración del proyecto ✅ (2026-07-06)

Creado el proyecto Next.js (App Router) con TypeScript estricto, TailwindCSS v4 y ESLint.

Dependencias declaradas en `package.json`: three, @react-three/fiber, @react-three/drei, @react-spring/three, framer-motion, zustand, @supabase/supabase-js, idb.

Estructura creada según CLAUDE.md:

- `src/app` — layout y página inicial (placeholder cozy)
- `src/components/{ui,house,rooms,character,sidebar,calendar,notifications}` — vacías, listas para las fases 2-6
- `src/hooks/useCurrentTime.ts` — hora real del dispositivo con `new Date()`
- `src/lib/supabase.ts` — cliente singleton con guard de configuración
- `src/store/useAppStore.ts` — store Zustand (personaje + actividades)
- `src/types/index.ts` — tipos centrales (Activity, RoomId, CharacterAnimation, etc.)
- `src/services`, `src/utils`, `src/assets/{models,textures,animations}` — preparadas

Notas:

- `.env.local` tiene placeholders de Supabase; la integración real es la Fase 8.
- Los tipos ya incluyen `PremiumRoomId` y `RoomDefinition.premium` para la arquitectura de habitaciones premium sin implementarlas.
- Paleta cozy definida como tokens de Tailwind en `globals.css` (cozy-cream, cozy-sand, cozy-peach, cozy-terracotta, cozy-wood, cozy-moss, cozy-sage, cozy-night).

Verificación pendiente en la máquina del usuario (el sandbox no tiene acceso al registro de npm):

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

## Fase 2 — Casa básica ⏳

Pendiente.
