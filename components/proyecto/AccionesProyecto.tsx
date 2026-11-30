"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { editarProyecto, eliminarProyecto } from "@/app/acciones/proyectos";
import { Boton } from "@/components/ui/Boton";
import { Modal } from "@/components/ui/Modal";
import { ConfirmarAccion } from "@/components/ui/ConfirmarAccion";
import { FormularioProyecto } from "@/components/proyectos/FormularioProyecto";
import type { Proyecto } from "@/lib/tipos";

// Editar y eliminar el proyecto (solo líder del proyecto o administrador)
export function AccionesProyecto({ proyecto }: { proyecto: Proyecto }) {
  const [editando, setEditando] = useState(false);

  return (
    <>
      <Boton onClick={() => setEditando(true)}>
        <Pencil className="size-4" aria-hidden /> Editar
      </Boton>
      <ConfirmarAccion
        textoBoton="Eliminar proyecto"
        soloIcono
        icono={<Trash2 className="size-4" aria-hidden />}
        titulo="¿Eliminar este proyecto?"
        mensaje={`Se eliminará "${proyecto.nombre}" con sus ${proyecto.totalTareas} tareas, comentarios e historial. Esta acción no se puede deshacer.`}
        textoConfirmar="Eliminar proyecto"
        accion={() => eliminarProyecto(proyecto.id)}
      />
      <Modal abierto={editando} alCerrar={() => setEditando(false)} titulo="Editar proyecto">
        <FormularioProyecto
          accion={editarProyecto.bind(null, proyecto.id)}
          proyecto={proyecto}
          alCancelar={() => setEditando(false)}
          alGuardar={() => setEditando(false)}
        />
      </Modal>
    </>
  );
}
