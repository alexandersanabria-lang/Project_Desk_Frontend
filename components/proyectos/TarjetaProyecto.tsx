import Link from "next/link";
import { CalendarDays, Users } from "lucide-react";
import { Insignia } from "@/components/ui/Insignia";
import { BarraProgreso } from "@/components/ui/BarraProgreso";
import { Avatar } from "@/components/ui/Avatar";
import { COLOR_ESTADO_PROYECTO, NOMBRE_ESTADO_PROYECTO, formatearRango } from "@/lib/formato";
import type { Proyecto } from "@/lib/tipos";

// Tarjeta de un proyecto en la lista: qué es, cuánto avanzó y quién lo lidera
export function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <Link
      href={`/proyectos/${proyecto.id}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-semibold text-slate-900 group-hover:text-indigo-700">{proyecto.nombre}</h2>
        <Insignia color={COLOR_ESTADO_PROYECTO[proyecto.estado]}>{NOMBRE_ESTADO_PROYECTO[proyecto.estado]}</Insignia>
      </div>
      <p className="mt-1.5 line-clamp-2 min-h-10 text-sm text-slate-500">{proyecto.descripcion ?? "Sin descripción."}</p>

      <div className="mt-5">
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="text-slate-500">
            {proyecto.tareasCompletadas} de {proyecto.totalTareas} tareas completadas
          </span>
          <span className="font-semibold tabular-nums">{proyecto.porcentajeAvance} %</span>
        </div>
        <BarraProgreso porcentaje={proyecto.porcentajeAvance} etiqueta={`Avance de ${proyecto.nombre}`} />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="flex items-center gap-2">
          <Avatar nombre={proyecto.liderNombre} tamano="pequeno" />
          {proyecto.liderNombre}
        </span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1" title="Integrantes">
            <Users className="size-3.5" aria-hidden /> {proyecto.totalMiembros}
          </span>
          <span className="flex items-center gap-1" title="Fechas">
            <CalendarDays className="size-3.5" aria-hidden /> {formatearRango(proyecto.fechaInicio, proyecto.fechaFin)}
          </span>
        </span>
      </div>
    </Link>
  );
}
