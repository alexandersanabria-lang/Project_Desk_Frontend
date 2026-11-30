"use client";

import { CircleCheck, CircleAlert, X } from "lucide-react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type TipoAviso = "exito" | "error";
type Aviso = { id: number; texto: string; tipo: TipoAviso };

const ContextoAvisos = createContext<(texto: string, tipo?: TipoAviso) => void>(() => {});

// Muestra mensajes cortos en la esquina inferior ("Tarea creada", "No tienes permiso…")
export function ProveedorAvisos({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);

  const quitar = useCallback((id: number) => {
    setAvisos((actuales) => actuales.filter((aviso) => aviso.id !== id));
  }, []);

  const avisar = useCallback(
    (texto: string, tipo: TipoAviso = "exito") => {
      const id = Date.now() + Math.random();
      setAvisos((actuales) => [...actuales, { id, texto, tipo }]);
      setTimeout(() => quitar(id), tipo === "error" ? 6000 : 3500);
    },
    [quitar]
  );

  return (
    <ContextoAvisos.Provider value={avisar}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4 sm:items-end">
        {avisos.map((aviso) => (
          <div
            key={aviso.id}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
          >
            {aviso.tipo === "exito" ? (
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />
            ) : (
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-rose-400" aria-hidden />
            )}
            <p className="flex-1">{aviso.texto}</p>
            <button type="button" onClick={() => quitar(aviso.id)} aria-label="Cerrar aviso" className="text-slate-400 hover:text-white">
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </ContextoAvisos.Provider>
  );
}

export function useAvisos() {
  return useContext(ContextoAvisos);
}
