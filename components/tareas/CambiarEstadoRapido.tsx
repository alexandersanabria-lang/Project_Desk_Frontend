"use client";

import { useTransition } from "react";
import { moverTarea } from "@/app/acciones/tareas";
import { useAvisos } from "@/components/ui/Avisos";
import { ESTADOS_TAREA, NOMBRE_ESTADO_TAREA } from "@/lib/formato";
import type { EstadoTarea } from "@/lib/tipos";

// Selector compacto para cambiar el estado de una tarea desde una lista
export function CambiarEstadoRapido({ tareaId, estado }: { tareaId: number; estado: EstadoTarea }) {
  const [procesando, iniciarTransicion] = useTransition();
  const avisar = useAvisos();

  return (
    <select
      aria-label="Cambiar estado"
      value={estado}
      disabled={procesando}
      onChange={(evento) => {
        const nuevo = evento.target.value as EstadoTarea;
        iniciarTransicion(async () => {
          const resultado = await moverTarea(tareaId, nuevo);
          if (resultado?.error) avisar(resultado.error, "error");
          else avisar(`Tarea en ${NOMBRE_ESTADO_TAREA[nuevo]}`);
        });
      }}
      className="control w-36 py-1.5 text-[13px]"
    >
      {ESTADOS_TAREA.map((valor) => (
        <option key={valor} value={valor}>
          {NOMBRE_ESTADO_TAREA[valor]}
        </option>
      ))}
    </select>
  );
}
