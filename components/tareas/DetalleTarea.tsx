"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { CalendarDays, Pencil, Tag, Trash2, UserRound } from "lucide-react";
import { comentar, editarTarea, eliminarComentario, eliminarTarea, moverTarea } from "@/app/acciones/tareas";
import { Modal } from "@/components/ui/Modal";
import { Boton, BotonEnviar } from "@/components/ui/Boton";
import { Insignia } from "@/components/ui/Insignia";
import { Avatar } from "@/components/ui/Avatar";
import { MensajeError } from "@/components/ui/Campo";
import { ConfirmarAccion } from "@/components/ui/ConfirmarAccion";
import { useAvisos } from "@/components/ui/Avisos";
import { useFormularioAccion } from "@/components/ui/useFormularioAccion";
import {
  COLOR_ESTADO_TAREA,
  COLOR_PRIORIDAD,
  ESTADOS_TAREA,
  NOMBRE_ESTADO_TAREA,
  NOMBRE_PRIORIDAD,
  formatearFecha,
  formatearMomento,
} from "@/lib/formato";
import type { Comentario, Etiqueta, Miembro, Tarea } from "@/lib/tipos";
import { FormularioTarea } from "./FormularioTarea";

// Detalle de una tarea (se abre con ?tarea=ID): información, cambio de estado,
// edición (líder/admin) y comentarios del equipo.
export function DetalleTarea({
  tarea,
  comentarios,
  miembros,
  etiquetas,
  puedoGestionar,
  usuarioId,
  esAdmin,
}: {
  tarea: Tarea;
  comentarios: Comentario[];
  miembros: Miembro[];
  etiquetas: Etiqueta[];
  puedoGestionar: boolean;
  usuarioId: number;
  esAdmin: boolean;
}) {
  const router = useRouter();
  const ruta = usePathname();
  const parametros = useSearchParams();
  const [editando, setEditando] = useState(false);

  function cerrar() {
    const nuevos = new URLSearchParams(parametros.toString());
    nuevos.delete("tarea");
    router.push(`${ruta}?${nuevos.toString()}`, { scroll: false });
  }

  const puedeMover = puedoGestionar || tarea.responsableId === usuarioId;

  return (
    <Modal
      abierto
      alCerrar={cerrar}
      titulo={editando ? "Editar tarea" : tarea.titulo}
      descripcion={editando ? undefined : tarea.proyectoNombre}
      ancho="max-w-2xl"
    >
      {editando ? (
        <FormularioTarea
          accion={editarTarea.bind(null, tarea.id)}
          tarea={tarea}
          miembros={miembros}
          etiquetas={etiquetas}
          alCancelar={() => setEditando(false)}
          alGuardar={() => setEditando(false)}
        />
      ) : (
        <div className="space-y-6">
          {/* Estado actual y prioridad */}
          <div className="flex flex-wrap items-center gap-2">
            <Insignia color={COLOR_ESTADO_TAREA[tarea.estado]}>{NOMBRE_ESTADO_TAREA[tarea.estado]}</Insignia>
            <Insignia color={COLOR_PRIORIDAD[tarea.prioridad]}>Prioridad {NOMBRE_PRIORIDAD[tarea.prioridad].toLowerCase()}</Insignia>
            {tarea.vencida && <Insignia color="bg-rose-600 text-white ring-rose-600">Vencida</Insignia>}
          </div>

          {/* Datos principales */}
          <dl className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
            <Dato icono={UserRound} titulo="Responsable">
              {tarea.responsableNombre ? (
                <span className="flex items-center gap-2">
                  <Avatar nombre={tarea.responsableNombre} tamano="pequeno" /> {tarea.responsableNombre}
                </span>
              ) : (
                <span className="italic text-slate-500">Sin asignar</span>
              )}
            </Dato>
            <Dato icono={CalendarDays} titulo="Fecha límite">
              <span className={tarea.vencida ? "font-medium text-rose-600" : ""}>{formatearFecha(tarea.fechaLimite)}</span>
            </Dato>
            <Dato icono={Tag} titulo="Etiquetas">
              {tarea.etiquetas.length ? (
                <span className="flex flex-wrap gap-x-3 gap-y-1">
                  {tarea.etiquetas.map((etiqueta) => (
                    <span key={etiqueta.id} className="inline-flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ backgroundColor: etiqueta.color }} />
                      {etiqueta.nombre}
                    </span>
                  ))}
                </span>
              ) : (
                <span className="text-slate-500">Ninguna</span>
              )}
            </Dato>
          </dl>

          {/* Descripción */}
          <section>
            <h3 className="mb-1.5 text-sm font-semibold">Descripción</h3>
            <p className="whitespace-pre-line text-sm text-slate-600">{tarea.descripcion ?? "Sin descripción."}</p>
          </section>

          {/* Cambiar estado (responsable, líder o admin) */}
          {puedeMover && <SelectorEstado tarea={tarea} />}

          {/* Acciones del líder / admin */}
          {puedoGestionar && (
            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              <Boton onClick={() => setEditando(true)}>
                <Pencil className="size-4" aria-hidden /> Editar tarea
              </Boton>
              <ConfirmarAccion
                textoBoton="Eliminar tarea"
                icono={<Trash2 className="size-4" aria-hidden />}
                titulo="¿Eliminar esta tarea?"
                mensaje={`Se eliminará "${tarea.titulo}" junto con sus comentarios. Esta acción no se puede deshacer.`}
                textoConfirmar="Eliminar"
                accion={() => eliminarTarea(tarea.id, tarea.proyectoId)}
              />
            </div>
          )}

          <SeccionComentarios tarea={tarea} comentarios={comentarios} usuarioId={usuarioId} esAdmin={esAdmin} />
        </div>
      )}
    </Modal>
  );
}

function Dato({ icono: Icono, titulo, children }: { icono: typeof UserRound; titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
        <Icono className="size-3.5" aria-hidden /> {titulo}
      </dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

// Botones de estado: muestran el actual y permiten pasar a otro con un clic
function SelectorEstado({ tarea }: { tarea: Tarea }) {
  const [procesando, iniciarTransicion] = useTransition();
  const avisar = useAvisos();

  function cambiar(estado: Tarea["estado"]) {
    iniciarTransicion(async () => {
      const resultado = await moverTarea(tarea.id, estado);
      if (resultado?.error) avisar(resultado.error, "error");
      else avisar(`Tarea en ${NOMBRE_ESTADO_TAREA[estado]}`);
    });
  }

  return (
    <section>
      <h3 className="mb-2 text-sm font-semibold">Cambiar estado</h3>
      <div role="group" aria-label="Estado de la tarea" className="inline-flex rounded-lg bg-slate-100 p-1">
        {ESTADOS_TAREA.map((estado) => {
          const actual = tarea.estado === estado;
          return (
            <button
              key={estado}
              type="button"
              disabled={procesando || actual}
              onClick={() => cambiar(estado)}
              aria-pressed={actual}
              className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition ${
                actual ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900 disabled:opacity-50"
              }`}
            >
              {NOMBRE_ESTADO_TAREA[estado]}
            </button>
          );
        })}
      </div>
    </section>
  );
}

// RF-32 y RF-33: comentarios de la tarea
function SeccionComentarios({
  tarea,
  comentarios,
  usuarioId,
  esAdmin,
}: {
  tarea: Tarea;
  comentarios: Comentario[];
  usuarioId: number;
  esAdmin: boolean;
}) {
  const [resultado, enviar] = useFormularioAccion(comentar.bind(null, tarea.id));

  return (
    <section className="border-t border-slate-100 pt-5">
      <h3 className="mb-3 text-sm font-semibold">
        Comentarios <span className="font-normal text-slate-400">({comentarios.length})</span>
      </h3>

      {/* React limpia el formulario automáticamente después de enviarlo */}
      <form action={enviar} className="mb-4 space-y-2">
        <textarea name="contenido" required maxLength={1000} rows={2} placeholder="Escribe un comentario para el equipo" aria-label="Nuevo comentario" className="control resize-none" />
        <MensajeError mensaje={resultado?.error} />
        <div className="flex justify-end">
          <BotonEnviar tamano="pequeno" textoCargando="Publicando…">
            Comentar
          </BotonEnviar>
        </div>
      </form>

      {comentarios.length === 0 ? (
        <p className="text-sm text-slate-500">Aún no hay comentarios.</p>
      ) : (
        <ul className="space-y-4">
          {comentarios.map((comentario) => (
            <li key={comentario.id} className="flex gap-3">
              <Avatar nombre={comentario.autorNombre} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm">
                    <span className="font-medium">{comentario.autorNombre}</span>
                    <span className="ml-2 text-xs text-slate-400">{formatearMomento(comentario.creadoEn)}</span>
                  </p>
                  {(comentario.autorId === usuarioId || esAdmin) && (
                    <ConfirmarAccion
                      soloIcono
                      varianteBoton="fantasma"
                      icono={<Trash2 className="size-4" aria-hidden />}
                      textoBoton="Eliminar comentario"
                      titulo="¿Eliminar este comentario?"
                      mensaje="El comentario se borrará para todo el equipo."
                      textoConfirmar="Eliminar"
                      accion={() => eliminarComentario(comentario.id)}
                    />
                  )}
                </div>
                <p className="mt-0.5 whitespace-pre-line text-sm text-slate-700">{comentario.contenido}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
