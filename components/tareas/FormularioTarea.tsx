"use client";

import { Boton, BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";
import { PieModal } from "@/components/ui/Modal";
import { useFormularioAccion } from "@/components/ui/useFormularioAccion";
import { ESTADOS_TAREA, NOMBRE_ESTADO_TAREA, NOMBRE_PRIORIDAD, PRIORIDADES } from "@/lib/formato";
import type { Etiqueta, Miembro, ResultadoAccion, Tarea } from "@/lib/tipos";

// Mismo formulario para crear y para editar una tarea.
// El responsable solo puede ser alguien del equipo del proyecto.
export function FormularioTarea({
  accion,
  tarea,
  miembros,
  etiquetas,
  alCancelar,
  alGuardar,
}: {
  accion: (anterior: ResultadoAccion, datos: FormData) => Promise<ResultadoAccion>;
  tarea?: Tarea;
  miembros: Miembro[];
  etiquetas: Etiqueta[];
  alCancelar: () => void;
  alGuardar?: () => void;
}) {
  const [resultado, enviar] = useFormularioAccion(accion, alGuardar);
  const esEdicion = Boolean(tarea);
  const etiquetasMarcadas = new Set(tarea?.etiquetas.map((etiqueta) => etiqueta.id));

  return (
    <form action={enviar} className="space-y-4">
      <Campo etiqueta="Título" htmlFor="titulo">
        <input id="titulo" name="titulo" required maxLength={150} defaultValue={tarea?.titulo} placeholder="Diseñar la página de contacto" className="control" autoFocus />
      </Campo>

      <Campo etiqueta="Descripción" htmlFor="descripcion" opcional ayuda="Qué hay que hacer y cómo saber que está terminado.">
        <textarea id="descripcion" name="descripcion" rows={3} maxLength={2000} defaultValue={tarea?.descripcion ?? ""} className="control resize-none" />
      </Campo>

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Responsable" htmlFor="responsableId" opcional>
          <select id="responsableId" name="responsableId" defaultValue={tarea?.responsableId ?? ""} className="control">
            <option value="">Sin asignar</option>
            {miembros.map((miembro) => (
              <option key={miembro.id} value={miembro.id}>
                {miembro.nombre}
                {miembro.esLider ? " (líder)" : ""}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Fecha límite" htmlFor="fechaLimite" opcional>
          <input id="fechaLimite" name="fechaLimite" type="date" defaultValue={tarea?.fechaLimite ?? ""} className="control" />
        </Campo>
        <Campo etiqueta="Prioridad" htmlFor="prioridad">
          <select id="prioridad" name="prioridad" defaultValue={tarea?.prioridad ?? "media"} className="control">
            {PRIORIDADES.map((prioridad) => (
              <option key={prioridad} value={prioridad}>
                {NOMBRE_PRIORIDAD[prioridad]}
              </option>
            ))}
          </select>
        </Campo>
        {esEdicion && (
          <Campo etiqueta="Estado" htmlFor="estado">
            <select id="estado" name="estado" defaultValue={tarea?.estado} className="control">
              {ESTADOS_TAREA.map((estado) => (
                <option key={estado} value={estado}>
                  {NOMBRE_ESTADO_TAREA[estado]}
                </option>
              ))}
            </select>
          </Campo>
        )}
      </div>

      {etiquetas.length > 0 && (
        <fieldset className="space-y-1.5">
          <legend className="flex w-full items-baseline justify-between text-sm font-medium text-slate-700">
            Etiquetas <span className="text-xs font-normal text-slate-400">Opcional</span>
          </legend>
          <div className="flex flex-wrap gap-2 pt-1">
            {etiquetas.map((etiqueta) => (
              <label key={etiqueta.id} className="cursor-pointer">
                <input type="checkbox" name="etiquetaIds" value={etiqueta.id} defaultChecked={etiquetasMarcadas.has(etiqueta.id)} className="peer sr-only" />
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200 transition
                    peer-checked:bg-indigo-50 peer-checked:text-indigo-700 peer-checked:ring-indigo-300 peer-focus-visible:outline-2 peer-focus-visible:outline-indigo-500"
                >
                  <span className="size-2 rounded-full" style={{ backgroundColor: etiqueta.color }} />
                  {etiqueta.nombre}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <MensajeError mensaje={resultado?.error} />

      <PieModal>
        <Boton onClick={alCancelar}>Cancelar</Boton>
        <BotonEnviar>{esEdicion ? "Guardar cambios" : "Crear tarea"}</BotonEnviar>
      </PieModal>
    </form>
  );
}
