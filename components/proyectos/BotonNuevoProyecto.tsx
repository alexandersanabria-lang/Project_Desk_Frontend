"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { crearProyecto } from "@/app/acciones/proyectos";
import { Boton } from "@/components/ui/Boton";
import { Modal } from "@/components/ui/Modal";
import { FormularioProyecto } from "./FormularioProyecto";

// "Nuevo proyecto": abre el formulario en una ventana. Al crear, se entra al proyecto.
export function BotonNuevoProyecto({ abrirAlInicio = false }: { abrirAlInicio?: boolean }) {
  const [abierto, setAbierto] = useState(abrirAlInicio);

  return (
    <>
      <Boton variante="primario" onClick={() => setAbierto(true)}>
        <Plus className="size-4" aria-hidden /> Nuevo proyecto
      </Boton>
      <Modal
        abierto={abierto}
        alCerrar={() => setAbierto(false)}
        titulo="Nuevo proyecto"
        descripcion="Serás el líder. Después podrás agregar integrantes y tareas."
      >
        <FormularioProyecto accion={crearProyecto} alCancelar={() => setAbierto(false)} />
      </Modal>
    </>
  );
}
