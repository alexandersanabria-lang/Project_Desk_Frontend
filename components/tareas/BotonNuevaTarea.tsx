"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { crearTarea } from "@/app/acciones/tareas";
import { Boton } from "@/components/ui/Boton";
import { Modal } from "@/components/ui/Modal";
import { FormularioTarea } from "./FormularioTarea";
import type { Etiqueta, Miembro } from "@/lib/tipos";

export function BotonNuevaTarea({
  proyectoId,
  miembros,
  etiquetas,
}: {
  proyectoId: number;
  miembros: Miembro[];
  etiquetas: Etiqueta[];
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <Boton variante="primario" onClick={() => setAbierto(true)}>
        <Plus className="size-4" aria-hidden /> Nueva tarea
      </Boton>
      <Modal abierto={abierto} alCerrar={() => setAbierto(false)} titulo="Nueva tarea" descripcion="Empieza en la columna Pendiente.">
        <FormularioTarea
          accion={crearTarea.bind(null, proyectoId)}
          miembros={miembros}
          etiquetas={etiquetas}
          alCancelar={() => setAbierto(false)}
          alGuardar={() => setAbierto(false)}
        />
      </Modal>
    </>
  );
}
