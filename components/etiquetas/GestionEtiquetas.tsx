"use client";

import { Pencil, Plus, Tag, Trash2 } from "lucide-react";
import { useState } from "react";
import { crearEtiqueta, editarEtiqueta, eliminarEtiqueta } from "@/app/acciones/administracion";
import { Boton, BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";
import { Modal, PieModal } from "@/components/ui/Modal";
import { ConfirmarAccion } from "@/components/ui/ConfirmarAccion";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { useFormularioAccion } from "@/components/ui/useFormularioAccion";
import type { Etiqueta } from "@/lib/tipos";

// Colores sugeridos para que las etiquetas se distingan bien entre sí
const COLORES = ["#2563eb", "#16a34a", "#dc2626", "#9333ea", "#ea580c", "#0891b2", "#db2777", "#64748b"];

// RF-30: lista de etiquetas con crear, editar y eliminar
export function GestionEtiquetas({ etiquetas }: { etiquetas: Etiqueta[] }) {
  // null = cerrado · "nueva" = crear · Etiqueta = editar esa etiqueta
  const [formulario, setFormulario] = useState<null | "nueva" | Etiqueta>(null);
  const cerrar = () => setFormulario(null);
  const etiquetaEditada = formulario !== null && formulario !== "nueva" ? formulario : undefined;

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Boton variante="primario" onClick={() => setFormulario("nueva")}>
          <Plus className="size-4" aria-hidden /> Nueva etiqueta
        </Boton>
      </div>

      {etiquetas.length === 0 ? (
        <EstadoVacio
          icono={Tag}
          titulo="Aún no hay etiquetas"
          descripcion="Las etiquetas sirven para clasificar tareas (por ejemplo: Frontend, Bug, Documentación)."
        />
      ) : (
        <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          {etiquetas.map((etiqueta) => (
            <li key={etiqueta.id} className="flex items-center gap-4 px-5 py-3">
              <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: etiqueta.color }} />
              <span className="flex-1 text-sm font-medium">{etiqueta.nombre}</span>
              <span className="text-xs text-slate-500">
                {etiqueta.totalTareas} {etiqueta.totalTareas === 1 ? "tarea" : "tareas"}
              </span>
              <div className="flex gap-1">
                <Boton variante="fantasma" tamano="pequeno" onClick={() => setFormulario(etiqueta)} aria-label={`Editar ${etiqueta.nombre}`} title="Editar">
                  <Pencil className="size-4" aria-hidden />
                </Boton>
                <ConfirmarAccion
                  soloIcono
                  varianteBoton="fantasma"
                  icono={<Trash2 className="size-4" aria-hidden />}
                  textoBoton={`Eliminar ${etiqueta.nombre}`}
                  titulo={`¿Eliminar la etiqueta "${etiqueta.nombre}"?`}
                  mensaje={
                    etiqueta.totalTareas
                      ? `Se quitará de ${etiqueta.totalTareas} ${etiqueta.totalTareas === 1 ? "tarea" : "tareas"}. Las tareas no se borran.`
                      : "No está asignada a ninguna tarea."
                  }
                  textoConfirmar="Eliminar"
                  accion={() => eliminarEtiqueta(etiqueta.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal abierto={formulario !== null} alCerrar={cerrar} titulo={etiquetaEditada ? "Editar etiqueta" : "Nueva etiqueta"} ancho="max-w-md">
        <FormularioEtiqueta key={etiquetaEditada?.id ?? "nueva"} etiqueta={etiquetaEditada} alTerminar={cerrar} />
      </Modal>
    </>
  );
}

function FormularioEtiqueta({ etiqueta, alTerminar }: { etiqueta?: Etiqueta; alTerminar: () => void }) {
  const accion = etiqueta ? editarEtiqueta.bind(null, etiqueta.id) : crearEtiqueta;
  const [resultado, enviar] = useFormularioAccion(accion, alTerminar);
  const [color, setColor] = useState(etiqueta?.color ?? COLORES[0]);
  const [nombre, setNombre] = useState(etiqueta?.nombre ?? "");

  return (
    <form action={enviar} className="space-y-4">
      <Campo etiqueta="Nombre" htmlFor="nombre">
        <input id="nombre" name="nombre" required maxLength={30} value={nombre} onChange={(evento) => setNombre(evento.target.value)} placeholder="Frontend" className="control" autoFocus />
      </Campo>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-700">Color</legend>
        <input type="hidden" name="color" value={color} />
        <div className="flex flex-wrap items-center gap-2">
          {COLORES.map((opcion) => (
            <button
              key={opcion}
              type="button"
              onClick={() => setColor(opcion)}
              aria-label={`Color ${opcion}`}
              aria-pressed={color === opcion}
              className={`size-7 rounded-full ring-offset-2 transition ${color === opcion ? "ring-2 ring-slate-900" : "hover:scale-110"}`}
              style={{ backgroundColor: opcion }}
            />
          ))}
          <label className="ml-1 flex items-center gap-2 text-xs text-slate-500">
            Otro
            <input type="color" value={color} onChange={(evento) => setColor(evento.target.value)} className="size-7 cursor-pointer rounded border-0 bg-transparent p-0" />
          </label>
        </div>
      </fieldset>

      {/* Vista previa de cómo se verá en las tareas */}
      <div className="rounded-lg bg-slate-50 px-3 py-2.5 text-xs text-slate-500">
        Vista previa:{" "}
        <span className="ml-1 inline-flex items-center gap-1.5 font-medium text-slate-700">
          <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
          {nombre || "Nombre"}
        </span>
      </div>

      <MensajeError mensaje={resultado?.error} />

      <PieModal>
        <Boton onClick={alTerminar}>Cancelar</Boton>
        <BotonEnviar>{etiqueta ? "Guardar cambios" : "Crear etiqueta"}</BotonEnviar>
      </PieModal>
    </form>
  );
}
