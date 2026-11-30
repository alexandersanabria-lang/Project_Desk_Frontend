// Barra de avance. Verde cuando llega al 100 %.
export function BarraProgreso({ porcentaje, etiqueta }: { porcentaje: number; etiqueta?: string }) {
  const completo = porcentaje >= 100;
  return (
    <div
      role="progressbar"
      aria-valuenow={porcentaje}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={etiqueta ?? "Avance"}
      className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${completo ? "bg-emerald-500" : "bg-indigo-500"}`}
        style={{ width: `${Math.min(100, Math.max(0, porcentaje))}%` }}
      />
    </div>
  );
}
