"use client";

import { useActionState } from "react";
import { useAvisos } from "./Avisos";
import type { ResultadoAccion } from "@/lib/tipos";

type Accion = (anterior: ResultadoAccion, datos: FormData) => Promise<ResultadoAccion>;

// Conecta un formulario con una Server Action:
// - devuelve el resultado (para mostrar el error dentro del formulario)
// - si sale bien, muestra el aviso de éxito y ejecuta alExito (por ejemplo, cerrar el modal)
export function useFormularioAccion(accion: Accion, alExito?: () => void) {
  const avisar = useAvisos();

  return useActionState<ResultadoAccion, FormData>(async (anterior, datos) => {
    const resultado = await accion(anterior, datos);
    if (resultado?.exito) {
      avisar(resultado.exito);
      alExito?.();
    }
    return resultado;
  }, null);
}
