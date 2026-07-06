export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-semibold tracking-tight text-cozy-wood">
        Cozy Life Companion
      </h1>
      <p className="max-w-md text-center text-lg leading-relaxed text-cozy-night/70">
        Tu compañero virtual está preparando la casa…
      </p>
      <span className="rounded-full bg-cozy-sand px-4 py-1 text-sm text-cozy-terracotta">
        Fase 1 · Proyecto configurado
      </span>
    </main>
  );
}
