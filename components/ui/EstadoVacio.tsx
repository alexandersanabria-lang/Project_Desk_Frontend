import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

// Lo que se muestra cuando una lista no tiene datos: explica qué falta y qué hacer
export function EstadoVacio({
  icono: Icono,
  titulo,
  descripcion,
  accion,
}: {
  icono: LucideIcon;
  titulo: string;
  descripcion: string;
  accion?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <Icono className="size-5" aria-hidden />
      </span>
      <h3 className="text-sm font-semibold text-slate-900">{titulo}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{descripcion}</p>
      {accion && <div className="mt-4">{accion}</div>}
    </div>
  );
}
