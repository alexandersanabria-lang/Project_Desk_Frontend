import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CalendarClock, CircleCheck, FolderKanban, ListChecks, Plus } from "lucide-react";
import { pedirApi } from "@/lib/api";
import { esGestor, obtenerUsuarioActual } from "@/lib/usuario";
import { COLOR_PRIORIDAD, NOMBRE_PRIORIDAD, formatearFecha, hoyEnPeru } from "@/lib/formato";
import type { Dashboard } from "@/lib/tipos";
import { EncabezadoPagina } from "@/components/ui/EncabezadoPagina";
import { Tarjeta, TituloTarjeta } from "@/components/ui/Tarjeta";
import { Insignia } from "@/components/ui/Insignia";
import { BarraProgreso } from "@/components/ui/BarraProgreso";
import { clasesBoton } from "@/components/ui/estilosBoton";
import { IndicadorResumen } from "@/components/IndicadorResumen";
import { GraficoEstados } from "@/components/graficos/GraficoEstados";
import { GraficoAvanceProyectos } from "@/components/graficos/GraficoAvanceProyectos";

export const metadata: Metadata = { title: "Panel" };

// RF-34 a RF-38: resumen según el rol de quien entra
export default async function PaginaPanel() {
  const [usuario, panel] = await Promise.all([obtenerUsuarioActual(), pedirApi<Dashboard>("/dashboard")]);
  const gestor = esGestor(usuario.rol);
  const { resumen } = panel;
  const primerNombre = usuario.nombre.split(" ")[0];
  const hoy = hoyEnPeru();

  return (
    <>
      <EncabezadoPagina
        titulo={`Hola, ${primerNombre}`}
        descripcion={
          gestor
            ? "Resumen del avance de los proyectos en los que participas."
            : "Resumen de las tareas que tienes asignadas."
        }
        acciones={
          gestor && (
            <Link href="/proyectos?nuevo=1" className={clasesBoton("primario")}>
              <Plus className="size-4" aria-hidden /> Nuevo proyecto
            </Link>
          )
        }
      />

      {/* 1. Números clave */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <IndicadorResumen icono={FolderKanban} tono="indigo" titulo="Proyectos" valor={resumen.totalProyectos} detalle="En los que participas" />
        <IndicadorResumen
          icono={ListChecks}
          titulo={gestor ? "Tareas" : "Mis tareas"}
          valor={resumen.totalTareas}
          detalle={`${resumen.tareasPendientes} pendientes · ${resumen.tareasEnProgreso} en progreso`}
        />
        <IndicadorResumen
          icono={CircleCheck}
          tono="verde"
          titulo="Completadas"
          valor={resumen.tareasCompletadas}
          detalle={resumen.totalTareas ? `${Math.round((resumen.tareasCompletadas / resumen.totalTareas) * 100)} % del total` : "Aún no hay tareas"}
        />
        <IndicadorResumen
          icono={AlertTriangle}
          tono={resumen.tareasVencidas ? "rojo" : "neutro"}
          titulo="Vencidas"
          valor={resumen.tareasVencidas}
          detalle={resumen.tareasVencidas ? "Pasaron su fecha límite" : "Todo al día"}
        />
      </div>

      {/* 2. Gráficos */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Tarjeta>
          <TituloTarjeta titulo="Tareas por estado" descripcion={gestor ? "Todas las tareas de tus proyectos" : "Tus tareas asignadas"} />
          <div className="p-5">
            <GraficoEstados datos={panel.tareasPorEstado} />
          </div>
        </Tarjeta>

        {gestor ? (
          <Tarjeta className="lg:col-span-2">
            <TituloTarjeta titulo="Avance por proyecto" descripcion="Porcentaje de tareas completadas en cada proyecto" />
            <div className="p-5">
              {panel.avancePorProyecto.length ? (
                <GraficoAvanceProyectos datos={panel.avancePorProyecto} />
              ) : (
                <p className="py-10 text-center text-sm text-slate-500">Aún no hay proyectos.</p>
              )}
            </div>
          </Tarjeta>
        ) : (
          <ProximasAVencer panel={panel} hoy={hoy} className="lg:col-span-2" />
        )}
      </div>

      {/* 3. Detalle para gestores: próximas a vencer y carga del equipo */}
      {gestor && (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <ProximasAVencer panel={panel} hoy={hoy} className="lg:col-span-2" />
          <Tarjeta>
            <TituloTarjeta titulo="Carga por integrante" descripcion="Tareas completadas del total asignado" />
            <ul className="divide-y divide-slate-100">
              {panel.tareasPorResponsable.length === 0 && <li className="px-5 py-8 text-center text-sm text-slate-500">Sin tareas asignadas.</li>}
              {panel.tareasPorResponsable.map((fila) => (
                <li key={fila.responsable} className="px-5 py-3">
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className={fila.responsable === "Sin asignar" ? "italic text-slate-500" : "font-medium"}>{fila.responsable}</span>
                    <span className="tabular-nums text-slate-500">
                      {fila.completadas}/{fila.total}
                    </span>
                  </div>
                  <BarraProgreso porcentaje={Math.round((fila.completadas / fila.total) * 100)} etiqueta={`Avance de ${fila.responsable}`} />
                </li>
              ))}
            </ul>
          </Tarjeta>
        </div>
      )}
    </>
  );
}

// RF-38: tareas sin terminar que vencen en los próximos 7 días
function ProximasAVencer({ panel, hoy, className }: { panel: Dashboard; hoy: string; className?: string }) {
  return (
    <Tarjeta className={className}>
      <TituloTarjeta titulo="Próximas a vencer" descripcion="Tareas sin terminar con fecha límite en los próximos 7 días" />
      {panel.proximasAVencer.length === 0 ? (
        <div className="flex flex-col items-center px-5 py-10 text-center">
          <CalendarClock className="mb-2 size-6 text-slate-400" aria-hidden />
          <p className="text-sm text-slate-500">No hay tareas por vencer esta semana.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {panel.proximasAVencer.map((tarea) => (
            <li key={tarea.id}>
              <Link
                href={`/proyectos/${tarea.proyectoId}?tarea=${tarea.id}`}
                className="flex items-center gap-4 px-5 py-3 transition hover:bg-slate-50"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{tarea.titulo}</p>
                  <p className="truncate text-xs text-slate-500">
                    {tarea.proyectoNombre} · {tarea.responsableNombre ?? "Sin asignar"}
                  </p>
                </div>
                <Insignia color={COLOR_PRIORIDAD[tarea.prioridad]}>{NOMBRE_PRIORIDAD[tarea.prioridad]}</Insignia>
                <span className={`w-16 text-right text-xs font-medium ${tarea.fechaLimite === hoy ? "text-amber-700" : "text-slate-600"}`}>
                  {tarea.fechaLimite === hoy ? "Hoy" : formatearFecha(tarea.fechaLimite)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Tarjeta>
  );
}
