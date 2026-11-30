import { CircleCheck, Crown, LoaderCircle, UserMinus } from "lucide-react";
import { quitarMiembro } from "@/app/acciones/proyectos";
import { Avatar } from "@/components/ui/Avatar";
import { BarraProgreso } from "@/components/ui/BarraProgreso";
import { ConfirmarAccion } from "@/components/ui/ConfirmarAccion";
import type { IntegranteProgreso, ProgresoEquipo } from "@/lib/tipos";
import { BotonAgregarIntegrante } from "./BotonAgregarIntegrante";

// Pestaña "Equipo y progreso": una tarjeta por integrante con su avance en ESTE proyecto
export function PestanaEquipo({
  proyectoId,
  equipo,
  puedoGestionar,
}: {
  proyectoId: number;
  equipo: ProgresoEquipo;
  puedoGestionar: boolean;
}) {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">Integrantes ({equipo.integrantes.length})</h2>
          <p className="text-sm text-slate-500">
            Avance de cada persona según las tareas que tiene asignadas.
            {equipo.tareasSinAsignar > 0 && (
              <span className="font-medium text-amber-700">
                {" "}
                Hay {equipo.tareasSinAsignar} {equipo.tareasSinAsignar === 1 ? "tarea sin asignar" : "tareas sin asignar"}.
              </span>
            )}
          </p>
        </div>
        {puedoGestionar && <BotonAgregarIntegrante proyectoId={proyectoId} idsActuales={equipo.integrantes.map((integrante) => integrante.id)} />}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {equipo.integrantes.map((integrante) => (
          <TarjetaIntegrante key={integrante.id} integrante={integrante} proyectoId={proyectoId} puedoGestionar={puedoGestionar} />
        ))}
      </div>
    </>
  );
}

function TarjetaIntegrante({
  integrante,
  proyectoId,
  puedoGestionar,
}: {
  integrante: IntegranteProgreso;
  proyectoId: number;
  puedoGestionar: boolean;
}) {
  const cifras = [
    { titulo: "Asignadas", valor: integrante.tareasAsignadas, color: "text-slate-900" },
    { titulo: "Hechas", valor: integrante.tareasCompletadas, color: "text-emerald-600" },
    { titulo: "En curso", valor: integrante.tareasEnProgreso, color: "text-sky-600" },
    { titulo: "Vencidas", valor: integrante.tareasVencidas, color: integrante.tareasVencidas ? "text-rose-600" : "text-slate-400" },
  ];

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <header className="flex items-center gap-3">
        <Avatar nombre={integrante.nombre} tamano="grande" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium">{integrante.nombre}</h3>
          <p className="flex items-center gap-1 text-xs text-slate-500">
            {integrante.esLider ? (
              <>
                <Crown className="size-3.5 text-amber-500" aria-hidden /> Líder del proyecto
              </>
            ) : (
              "Integrante"
            )}
          </p>
        </div>
        {puedoGestionar && !integrante.esLider && (
          <ConfirmarAccion
            soloIcono
            varianteBoton="fantasma"
            icono={<UserMinus className="size-4" aria-hidden />}
            textoBoton={`Quitar a ${integrante.nombre}`}
            titulo={`¿Quitar a ${integrante.nombre} del equipo?`}
            mensaje={`Sus ${integrante.tareasAsignadas} tareas en este proyecto quedarán sin asignar. Podrás volver a agregarlo después.`}
            textoConfirmar="Quitar del equipo"
            accion={quitarMiembro.bind(null, proyectoId, integrante.id)}
          />
        )}
      </header>

      <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
        {cifras.map((cifra) => (
          <div key={cifra.titulo} className="rounded-lg bg-slate-50 py-2">
            <dd className={`text-lg font-semibold tabular-nums ${cifra.color}`}>{cifra.valor}</dd>
            <dt className="text-[11px] text-slate-500">{cifra.titulo}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="text-slate-500">Avance</span>
          <span className="font-semibold tabular-nums">{integrante.porcentajeAvance} %</span>
        </div>
        <BarraProgreso porcentaje={integrante.porcentajeAvance} etiqueta={`Avance de ${integrante.nombre}`} />
      </div>

      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
        {integrante.tareasAsignadas === 0 ? (
          <p className="text-slate-400">Aún no tiene tareas asignadas.</p>
        ) : (
          <>
            <p className="flex items-start gap-1.5 text-slate-600">
              <LoaderCircle className="mt-px size-3.5 shrink-0 text-sky-500" aria-hidden />
              <span>
                <span className="text-slate-400">Trabajando en: </span>
                {integrante.trabajandoEn ?? "Nada en este momento"}
              </span>
            </p>
            <p className="flex items-start gap-1.5 text-slate-600">
              <CircleCheck className="mt-px size-3.5 shrink-0 text-emerald-500" aria-hidden />
              <span>
                <span className="text-slate-400">Última completada: </span>
                {integrante.ultimaCompletada ?? "Ninguna todavía"}
              </span>
            </p>
          </>
        )}
      </div>
    </article>
  );
}
