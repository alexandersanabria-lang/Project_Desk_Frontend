"use client";

import { Boton, BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";
import { PieModal } from "@/components/ui/Modal";
import { useFormularioAccion } from "@/components/ui/useFormularioAccion";
import { ESTADOS_PROYECTO, NOMBRE_ESTADO_PROYECTO } from "@/lib/formato";
import type { Proyecto, ResultadoAccion } from "@/lib/tipos";

// Mismo formulario para crear y para editar un proyecto
export function FormularioProyecto({
  accion,
  proyecto,
  alCancelar,
  alGuardar,
}: {
  accion: (anterior: ResultadoAccion, datos: FormData) => Promise<ResultadoAccion>;
  proyecto?: Proyecto;
  alCancelar: () => void;
  alGuardar?: () => void;
}) {
  const [resultado, enviar] = useFormularioAccion(accion, alGuardar);
  const esEdicion = Boolean(proyecto);

  return (
    <form action={enviar} className="space-y-4">
      <Campo etiqueta="Nombre del proyecto" htmlFor="nombre">
        <input id="nombre" name="nombre" required maxLength={100} defaultValue={proyecto?.nombre} placeholder="Lanzamiento del sitio web" className="control" autoFocus />
      </Campo>

      <Campo etiqueta="Descripción" htmlFor="descripcion" opcional ayuda="En una o dos líneas: qué se quiere lograr.">
        <textarea id="descripcion" name="descripcion" rows={3} maxLength={2000} defaultValue={proyecto?.descripcion ?? ""} className="control resize-none" />
      </Campo>

      <div className="grid grid-cols-2 gap-4">
        <Campo etiqueta="Fecha de inicio" htmlFor="fechaInicio" opcional>
          <input id="fechaInicio" name="fechaInicio" type="date" defaultValue={proyecto?.fechaInicio ?? ""} className="control" />
        </Campo>
        <Campo etiqueta="Fecha de fin" htmlFor="fechaFin" opcional>
          <input id="fechaFin" name="fechaFin" type="date" defaultValue={proyecto?.fechaFin ?? ""} className="control" />
        </Campo>
      </div>

      {esEdicion && (
        <Campo etiqueta="Estado" htmlFor="estado" ayuda="Finalizado: se completó. Archivado: ya no se trabaja en él.">
          <select id="estado" name="estado" defaultValue={proyecto?.estado} className="control">
            {ESTADOS_PROYECTO.map((estado) => (
              <option key={estado} value={estado}>
                {NOMBRE_ESTADO_PROYECTO[estado]}
              </option>
            ))}
          </select>
        </Campo>
      )}

      <MensajeError mensaje={resultado?.error} />

      <PieModal>
        <Boton onClick={alCancelar}>Cancelar</Boton>
        <BotonEnviar>{esEdicion ? "Guardar cambios" : "Crear proyecto"}</BotonEnviar>
      </PieModal>
    </form>
  );
}
