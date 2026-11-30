import type { ReactNode } from "react";

// Contenedor blanco con borde: la "caja" base de toda la interfaz
export function Tarjeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-slate-200 bg-white shadow-xs ${className}`}>{children}</section>;
}

// Título de una tarjeta, con una acción opcional a la derecha
export function TituloTarjeta({
  titulo,
  descripcion,
  accion,
}: {
  titulo: string;
  descripcion?: string;
  accion?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">{titulo}</h2>
        {descripcion && <p className="mt-0.5 text-xs text-slate-500">{descripcion}</p>}
      </div>
      {accion}
    </div>
  );
}
