"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

// Ventana emergente basada en <dialog> del navegador:
// bloquea el fondo, se cierra con Esc, con la X o haciendo clic fuera.
export function Modal({
  abierto,
  alCerrar,
  titulo,
  descripcion,
  children,
  ancho = "max-w-lg",
}: {
  abierto: boolean;
  alCerrar: () => void;
  titulo: string;
  descripcion?: string;
  children: ReactNode;
  ancho?: string;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = dialogo.current;
    if (!elemento) return;
    if (abierto && !elemento.open) elemento.showModal();
    if (!abierto && elemento.open) elemento.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogo}
      onClose={alCerrar}
      onClick={(evento) => {
        if (evento.target === dialogo.current) alCerrar(); // clic en el fondo oscuro
      }}
      className={`m-auto w-[calc(100%-2rem)] ${ancho} rounded-2xl bg-white p-0 text-slate-900 shadow-2xl
        backdrop:bg-slate-900/40 backdrop:backdrop-blur-[2px]`}
    >
      {/* El contenido solo existe mientras está abierto: así cada vez empieza limpio */}
      {abierto && (
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-base font-semibold">{titulo}</h2>
              {descripcion && <p className="mt-0.5 text-sm text-slate-500">{descripcion}</p>}
            </div>
            <button
              type="button"
              onClick={alCerrar}
              aria-label="Cerrar"
              className="-mr-2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <div className="px-6 py-5">{children}</div>
        </div>
      )}
    </dialog>
  );
}

// Pie de formulario dentro de un modal: botones alineados a la derecha
export function PieModal({ children }: { children: ReactNode }) {
  return <div className="-mx-6 -mb-5 mt-6 flex justify-end gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-3 rounded-b-2xl">{children}</div>;
}
