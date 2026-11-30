"use client";

import { CircleAlert } from "lucide-react";
import { Boton } from "@/components/ui/Boton";

// Se muestra si una página falla al cargar (por ejemplo, la API no responde)
export default function ErrorDePagina({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
        <CircleAlert className="size-6" aria-hidden />
      </span>
      <h1 className="text-lg font-semibold">No se pudo cargar esta página</h1>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{error.message || "Ocurrió un error inesperado."}</p>
      <Boton variante="primario" className="mt-6" onClick={reset}>
        Intentar de nuevo
      </Boton>
    </div>
  );
}
