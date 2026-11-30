import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ListChecks } from "lucide-react";
import { pedirApi } from "@/lib/api";
import { COLOR_PRIORIDAD, NOMBRE_PRIORIDAD, formatearFecha, hoyEnPeru } from "@/lib/formato";
import type { Tarea } from "@/lib/tipos";
import { EncabezadoPagina } from "@/components/ui/EncabezadoPagina";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { CambiarEstadoRapido } from "@/components/tareas/CambiarEstadoRapido";

export const metadata: Metadata = { title: "Mis tareas" };

// Suma días a una fecha "AAAA-MM-DD"
function sumarDias(fecha: string, dias: number) {
  const valor = new Date(`${fecha}T00:00:00Z`);
  valor.setUTCDate(valor.getUTCDate() + dias);
  return valor.toISOString().slice(0, 10);
}

// RF-26: tareas asignadas al usuario, agrupadas por urgencia
export default async function PaginaMisTareas() {
  const tareas = await pedirApi<Tarea[]>("/tareas/mias");
  const hoy = hoyEnPeru();
  const enUnaSemana = sumarDias(hoy, 7);
  const pendientes = tareas.filter((tarea) => tarea.estado !== "hecho");

  // Cada tarea va a un solo grupo, en orden de urgencia
  const grupos = [
    { titulo: "Vencidas", tono: "text-rose-600", tareas: pendientes.filter((t) => t.vencida) },
    { titulo: "Vencen hoy", tono: "text-amber-700", tareas: pendientes.filter((t) => t.fechaLimite === hoy) },
    {
      titulo: "Próximos 7 días",
      tono: "text-slate-900",
      tareas: pendientes.filter((t) => t.fechaLimite && t.fechaLimite > hoy && t.fechaLimite <= enUnaSemana),
    },
    { titulo: "Más adelante", tono: "text-slate-900", tareas: pendientes.filter((t) => t.fechaLimite && t.fechaLimite > enUnaSemana) },
    { titulo: "Sin fecha límite", tono: "text-slate-900", tareas: pendientes.filter((t) => !t.fechaLimite) },
    { titulo: "Completadas", tono: "text-emerald-700", tareas: tareas.filter((t) => t.estado === "hecho") },
  ].filter((grupo) => grupo.tareas.length > 0);

  return (
    <>
      <EncabezadoPagina
        titulo="Mis tareas"
        descripcion={`Tareas asignadas a ti en todos tus proyectos: ${pendientes.length} por terminar y ${tareas.length - pendientes.length} completadas.`}
      />

      {tareas.length === 0 ? (
        <EstadoVacio
          icono={ListChecks}
          titulo="No tienes tareas asignadas"
          descripcion="Cuando el líder de un proyecto te asigne una tarea, aparecerá aquí ordenada por fecha."
        />
      ) : (
        <div className="space-y-8">
          {grupos.map((grupo) => (
            <section key={grupo.titulo}>
              <h2 className={`mb-3 flex items-center gap-2 text-sm font-semibold ${grupo.tono}`}>
                {grupo.titulo}
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">{grupo.tareas.length}</span>
              </h2>
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                {grupo.tareas.map((tarea) => (
                  <li key={tarea.id} className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center">
                    <Link href={`/proyectos/${tarea.proyectoId}?tarea=${tarea.id}`} className="group min-w-0 flex-1">
                      <p className={`truncate text-sm font-medium group-hover:text-indigo-700 ${tarea.estado === "hecho" ? "text-slate-500 line-through" : ""}`}>
                        {tarea.titulo}
                      </p>
                      <p className="truncate text-xs text-slate-500">{tarea.proyectoNombre}</p>
                    </Link>
                    <div className="flex items-center gap-3">
                      <Insignia color={COLOR_PRIORIDAD[tarea.prioridad]}>{NOMBRE_PRIORIDAD[tarea.prioridad]}</Insignia>
                      <span className={`flex w-24 items-center gap-1 text-xs ${tarea.vencida ? "font-medium text-rose-600" : "text-slate-500"}`}>
                        <CalendarDays className="size-3.5" aria-hidden />
                        {formatearFecha(tarea.fechaLimite)}
                      </span>
                      <CambiarEstadoRapido tareaId={tarea.id} estado={tarea.estado} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
