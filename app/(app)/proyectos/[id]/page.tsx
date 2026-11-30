import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Activity, CalendarDays, Crown, KanbanSquare, Users } from "lucide-react";
import { ErrorApi, pedirApi } from "@/lib/api";
import { obtenerUsuarioActual } from "@/lib/usuario";
import { COLOR_ESTADO_PROYECTO, NOMBRE_ESTADO_PROYECTO, formatearRango } from "@/lib/formato";
import type { Actividad, Comentario, Etiqueta, ProgresoEquipo, ProyectoDetalle, Tarea } from "@/lib/tipos";
import { Insignia } from "@/components/ui/Insignia";
import { BarraProgreso } from "@/components/ui/BarraProgreso";
import { AccionesProyecto } from "@/components/proyecto/AccionesProyecto";
import { PestanaEquipo } from "@/components/proyecto/PestanaEquipo";
import { PestanaActividad } from "@/components/proyecto/PestanaActividad";
import { FiltrosTablero } from "@/components/tareas/FiltrosTablero";
import { BotonNuevaTarea } from "@/components/tareas/BotonNuevaTarea";
import { TableroKanban } from "@/components/tareas/TableroKanban";
import { DetalleTarea } from "@/components/tareas/DetalleTarea";

export const metadata: Metadata = { title: "Proyecto" };

const PESTANAS = [
  { id: "tablero", texto: "Tablero", icono: KanbanSquare },
  { id: "equipo", texto: "Equipo y progreso", icono: Users },
  { id: "actividad", texto: "Actividad", icono: Activity },
] as const;

type IdPestana = (typeof PESTANAS)[number]["id"];

// Si la API dice que no existe o que no hay acceso, se muestra la página "no encontrado"
async function pedirOMostrar404<T>(ruta: string) {
  try {
    return await pedirApi<T>(ruta);
  } catch (error) {
    if (error instanceof ErrorApi && (error.estado === 403 || error.estado === 404)) notFound();
    throw error;
  }
}

// Módulo de un proyecto: encabezado con su avance + 3 pestañas (tablero, equipo, actividad)
export default async function PaginaProyecto({ params, searchParams }: PageProps<"/proyectos/[id]">) {
  const { id } = await params;
  const filtros = await searchParams;
  const proyectoId = Number(id);
  if (!Number.isInteger(proyectoId) || proyectoId <= 0) notFound();

  const pestana: IdPestana = PESTANAS.some((p) => p.id === filtros.pestana) ? (filtros.pestana as IdPestana) : "tablero";
  const tareaAbierta = typeof filtros.tarea === "string" ? Number(filtros.tarea) : null;

  const [usuario, proyecto, etiquetas] = await Promise.all([
    obtenerUsuarioActual(),
    pedirOMostrar404<ProyectoDetalle>(`/proyectos/${proyectoId}`),
    pedirApi<Etiqueta[]>("/etiquetas"),
  ]);

  return (
    <>
      {/* Ruta */}
      <nav aria-label="Ruta" className="mb-3 text-xs text-slate-500">
        <Link href="/proyectos" className="hover:text-slate-800">
          Proyectos
        </Link>
        <span className="mx-1.5">/</span>
        <span>{proyecto.nombre}</span>
      </nav>

      {/* 1. Encabezado del proyecto */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">{proyecto.nombre}</h1>
              <Insignia color={COLOR_ESTADO_PROYECTO[proyecto.estado]}>{NOMBRE_ESTADO_PROYECTO[proyecto.estado]}</Insignia>
            </div>
            {proyecto.descripcion && <p className="mt-1.5 max-w-2xl text-sm text-slate-600">{proyecto.descripcion}</p>}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Crown className="size-4 text-amber-500" aria-hidden /> Líder: {proyecto.liderNombre}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="size-4" aria-hidden /> {proyecto.totalMiembros}{" "}
                {proyecto.totalMiembros === 1 ? "integrante" : "integrantes"}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden /> {formatearRango(proyecto.fechaInicio, proyecto.fechaFin)}
              </span>
            </div>
          </div>
          {proyecto.puedoGestionar && (
            <div className="flex shrink-0 gap-2">
              <AccionesProyecto proyecto={proyecto} />
            </div>
          )}
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-baseline justify-between text-sm">
            <span className="text-slate-600">
              <span className="font-medium text-slate-900">{proyecto.tareasCompletadas}</span> de {proyecto.totalTareas} tareas completadas
            </span>
            <span className="text-lg font-semibold tabular-nums">{proyecto.porcentajeAvance} %</span>
          </div>
          <BarraProgreso porcentaje={proyecto.porcentajeAvance} etiqueta="Avance del proyecto" />
        </div>
      </section>

      {/* 2. Pestañas */}
      <nav aria-label="Secciones del proyecto" className="mt-6 flex gap-1 border-b border-slate-200">
        {PESTANAS.map(({ id: idPestana, texto, icono: Icono }) => {
          const activa = pestana === idPestana;
          return (
            <Link
              key={idPestana}
              href={`/proyectos/${proyectoId}?pestana=${idPestana}`}
              aria-current={activa ? "page" : undefined}
              scroll={false}
              className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition ${
                activa ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"
              }`}
            >
              <Icono className="size-4" aria-hidden />
              {texto}
            </Link>
          );
        })}
      </nav>

      {/* 3. Contenido de la pestaña elegida */}
      <div className="mt-6">
        {pestana === "tablero" && (
          <PestanaTablero proyecto={proyecto} etiquetas={etiquetas} filtros={filtros} usuarioId={usuario.id} />
        )}
        {pestana === "equipo" && (
          <PestanaEquipo
            proyectoId={proyectoId}
            equipo={await pedirApi<ProgresoEquipo>(`/proyectos/${proyectoId}/equipo`)}
            puedoGestionar={proyecto.puedoGestionar}
          />
        )}
        {pestana === "actividad" && <PestanaActividad actividad={await pedirApi<Actividad[]>(`/proyectos/${proyectoId}/actividad`)} />}
      </div>

      {/* Detalle de una tarea (?tarea=ID) */}
      {tareaAbierta && (
        <VentanaTarea
          tareaId={tareaAbierta}
          proyecto={proyecto}
          etiquetas={etiquetas}
          usuarioId={usuario.id}
          esAdmin={usuario.rol === "ADMIN"}
        />
      )}
    </>
  );
}

async function PestanaTablero({
  proyecto,
  etiquetas,
  filtros,
  usuarioId,
}: {
  proyecto: ProyectoDetalle;
  etiquetas: Etiqueta[];
  filtros: Record<string, string | string[] | undefined>;
  usuarioId: number;
}) {
  // Los filtros de la URL se envían tal cual a la API
  const consulta = new URLSearchParams();
  for (const nombre of ["buscar", "prioridad", "responsableId", "etiquetaId"]) {
    const valor = filtros[nombre];
    if (typeof valor === "string" && valor) consulta.set(nombre, valor);
  }
  const tareas = await pedirApi<Tarea[]>(`/proyectos/${proyecto.id}/tareas?${consulta.toString()}`);
  const puedeMoverAlguna = tareas.some((tarea) => proyecto.puedoGestionar || tarea.responsableId === usuarioId);

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
        <FiltrosTablero miembros={proyecto.miembros} etiquetas={etiquetas} />
        {proyecto.puedoGestionar && <BotonNuevaTarea proyectoId={proyecto.id} miembros={proyecto.miembros} etiquetas={etiquetas} />}
      </div>
      {puedeMoverAlguna && (
        <p className="mb-3 text-xs text-slate-500">
          Arrastra una tarea a otra columna para cambiar su estado. Haz clic en ella para ver el detalle.
          {!proyecto.puedoGestionar && " Solo puedes mover las tareas asignadas a ti."}
        </p>
      )}
      <TableroKanban tareas={tareas} puedoGestionar={proyecto.puedoGestionar} usuarioId={usuarioId} />
    </>
  );
}

async function VentanaTarea({
  tareaId,
  proyecto,
  etiquetas,
  usuarioId,
  esAdmin,
}: {
  tareaId: number;
  proyecto: ProyectoDetalle;
  etiquetas: Etiqueta[];
  usuarioId: number;
  esAdmin: boolean;
}) {
  let tarea: Tarea;
  let comentarios: Comentario[];
  try {
    [tarea, comentarios] = await Promise.all([
      pedirApi<Tarea>(`/tareas/${tareaId}`),
      pedirApi<Comentario[]>(`/tareas/${tareaId}/comentarios`),
    ]);
  } catch (error) {
    // Si la tarea ya no existe (o el id no es válido), simplemente no se abre la ventana
    if (error instanceof ErrorApi) return null;
    throw error;
  }
  if (tarea.proyectoId !== proyecto.id) return null;

  return (
    <DetalleTarea
      key={`${tarea.id}-${tarea.actualizadoEn}`}
      tarea={tarea}
      comentarios={comentarios}
      miembros={proyecto.miembros}
      etiquetas={etiquetas}
      puedoGestionar={proyecto.puedoGestionar}
      usuarioId={usuarioId}
      esAdmin={esAdmin}
    />
  );
}
