import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { pedirApi } from "@/lib/api";
import { esGestor, obtenerUsuarioActual } from "@/lib/usuario";
import { ESTADOS_PROYECTO, NOMBRE_ESTADO_PROYECTO } from "@/lib/formato";
import type { EstadoProyecto, Proyecto } from "@/lib/tipos";
import { EncabezadoPagina } from "@/components/ui/EncabezadoPagina";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { BotonNuevoProyecto } from "@/components/proyectos/BotonNuevoProyecto";
import { TarjetaProyecto } from "@/components/proyectos/TarjetaProyecto";

export const metadata: Metadata = { title: "Proyectos" };

// RF-13: lista de proyectos que el usuario puede ver, filtrable por estado
export default async function PaginaProyectos({ searchParams }: PageProps<"/proyectos">) {
  const { estado, nuevo } = await searchParams;
  const [usuario, proyectos] = await Promise.all([obtenerUsuarioActual(), pedirApi<Proyecto[]>("/proyectos")]);
  const gestor = esGestor(usuario.rol);

  const filtro = ESTADOS_PROYECTO.includes(estado as EstadoProyecto) ? (estado as EstadoProyecto) : null;
  const visibles = filtro ? proyectos.filter((proyecto) => proyecto.estado === filtro) : proyectos;
  const cantidad = (valor: EstadoProyecto | null) =>
    valor ? proyectos.filter((proyecto) => proyecto.estado === valor).length : proyectos.length;

  return (
    <>
      <EncabezadoPagina
        titulo="Proyectos"
        descripcion={
          usuario.rol === "ADMIN"
            ? "Todos los proyectos del sistema."
            : "Proyectos en los que participas. Entra a uno para ver su tablero, su equipo y su actividad."
        }
        acciones={gestor && <BotonNuevoProyecto abrirAlInicio={nuevo === "1"} />}
      />

      {/* Filtro por estado */}
      <nav aria-label="Filtrar por estado" className="mb-6 flex flex-wrap gap-2">
        {[null, ...ESTADOS_PROYECTO].map((valor) => {
          const activo = filtro === valor;
          return (
            <Link
              key={valor ?? "todos"}
              href={valor ? `/proyectos?estado=${valor}` : "/proyectos"}
              aria-current={activo ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ring-inset transition ${
                activo ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {valor ? NOMBRE_ESTADO_PROYECTO[valor] : "Todos"}
              <span className={`ml-1.5 tabular-nums ${activo ? "text-slate-300" : "text-slate-400"}`}>{cantidad(valor)}</span>
            </Link>
          );
        })}
      </nav>

      {visibles.length === 0 ? (
        <EstadoVacio
          icono={FolderKanban}
          titulo={proyectos.length === 0 ? "Aún no hay proyectos" : "No hay proyectos con este estado"}
          descripcion={
            proyectos.length === 0
              ? gestor
                ? "Crea el primer proyecto para empezar a organizar las tareas de tu equipo."
                : "Cuando un líder te agregue a un proyecto, aparecerá aquí."
              : "Prueba con otro filtro."
          }
          accion={proyectos.length === 0 && gestor ? <BotonNuevoProyecto /> : undefined}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibles.map((proyecto) => (
            <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
          ))}
        </div>
      )}
    </>
  );
}
