"use client";

import { LoaderCircle } from "lucide-react";
import { useState, useTransition, type ReactNode } from "react";
import { Boton, type VarianteBoton } from "./Boton";
import { Modal } from "./Modal";
import { useAvisos } from "./Avisos";
import type { ResultadoAccion } from "@/lib/tipos";

// Botón que pide confirmación antes de una acción que no se puede deshacer (eliminar, quitar…)
export function ConfirmarAccion({
  textoBoton,
  icono,
  titulo,
  mensaje,
  textoConfirmar,
  accion,
  varianteBoton = "secundario",
  soloIcono = false,
}: {
  textoBoton: string;
  icono?: ReactNode; // ícono ya dibujado, ej. <Trash2 className="size-4" />

  titulo: string;
  mensaje: string;
  textoConfirmar: string;
  accion: () => Promise<ResultadoAccion>;
  varianteBoton?: VarianteBoton;
  soloIcono?: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const [procesando, iniciarTransicion] = useTransition();
  const avisar = useAvisos();

  function confirmar() {
    iniciarTransicion(async () => {
      const resultado = await accion();
      if (resultado?.error) {
        avisar(resultado.error, "error");
        return;
      }
      if (resultado?.exito) avisar(resultado.exito);
      setAbierto(false);
    });
  }

  return (
    <>
      <Boton
        variante={varianteBoton}
        tamano={soloIcono ? "pequeno" : "normal"}
        onClick={() => setAbierto(true)}
        aria-label={soloIcono ? textoBoton : undefined}
        title={soloIcono ? textoBoton : undefined}
      >
        {icono}
        {!soloIcono && textoBoton}
      </Boton>

      <Modal abierto={abierto} alCerrar={() => setAbierto(false)} titulo={titulo} ancho="max-w-md">
        <p className="text-sm text-slate-600">{mensaje}</p>
        <div className="mt-6 flex justify-end gap-2">
          <Boton onClick={() => setAbierto(false)} disabled={procesando}>
            Cancelar
          </Boton>
          <Boton variante="peligro" onClick={confirmar} disabled={procesando}>
            {procesando && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            {textoConfirmar}
          </Boton>
        </div>
      </Modal>
    </>
  );
}
