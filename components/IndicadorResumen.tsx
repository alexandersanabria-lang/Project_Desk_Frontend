import type { LucideIcon } from "lucide-react";

const TONOS = {
  neutro: "bg-slate-100 text-slate-600",
  indigo: "bg-indigo-50 text-indigo-600",
  verde: "bg-emerald-50 text-emerald-600",
  rojo: "bg-rose-50 text-rose-600",
};

// Tarjeta de un número clave (KPI): ícono, nombre, valor y una línea de contexto
export function IndicadorResumen({
  icono: Icono,
  titulo,
  valor,
  detalle,
  tono = "neutro",
}: {
  icono: LucideIcon;
  titulo: string;
  valor: number;
  detalle: string;
  tono?: keyof typeof TONOS;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-3">
        <span className={`flex size-9 items-center justify-center rounded-lg ${TONOS[tono]}`}>
          <Icono className="size-4.5" aria-hidden />
        </span>
        <p className="text-sm font-medium text-slate-600">{titulo}</p>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight tabular-nums">{valor}</p>
      <p className="mt-1 text-xs text-slate-500">{detalle}</p>
    </div>
  );
}
