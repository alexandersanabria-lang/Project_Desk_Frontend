// Mientras una página carga, se muestra su "esqueleto" en lugar de una pantalla en blanco
export default function Cargando() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Cargando">
      <div className="mb-2 h-7 w-48 rounded-lg bg-slate-200" />
      <div className="mb-8 h-4 w-80 max-w-full rounded bg-slate-200" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((numero) => (
          <div key={numero} className="h-32 rounded-xl bg-slate-200/70" />
        ))}
      </div>
      <div className="mt-6 h-72 rounded-xl bg-slate-200/70" />
    </div>
  );
}
