"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { NOMBRE_PRIORIDAD, PRIORIDADES } from "@/lib/formato";
import type { Etiqueta, Miembro } from "@/lib/tipos";

const FILTROS = ["buscar", "prioridad", "responsableId", "etiquetaId"] as const;

// RF-28 y RF-29: filtros del tablero. Se guardan en la URL (?prioridad=alta...)
// para que la página los aplique al pedir las tareas a la API.
export function FiltrosTablero({ miembros, etiquetas }: { miembros: Miembro[]; etiquetas: Etiqueta[] }) {
  const router = useRouter();
  const ruta = usePathname();
  const parametros = useSearchParams();
  const [busqueda, setBusqueda] = useState(parametros.get("buscar") ?? "");

  function aplicar(nombre: (typeof FILTROS)[number], valor: string) {
    const nuevos = new URLSearchParams(parametros.toString());
    if (valor) nuevos.set(nombre, valor);
    else nuevos.delete(nombre);
    router.replace(`${ruta}?${nuevos.toString()}`, { scroll: false });
  }

  // La búsqueda se aplica cuando se deja de escribir (300 ms)
  useEffect(() => {
    if (busqueda === (parametros.get("buscar") ?? "")) return;
    const espera = setTimeout(() => aplicar("buscar", busqueda.trim()), 300);
    return () => clearTimeout(espera);
  });

  const hayFiltros = FILTROS.some((nombre) => parametros.get(nombre));

  function limpiar() {
    setBusqueda("");
    const nuevos = new URLSearchParams(parametros.toString());
    FILTROS.forEach((nombre) => nuevos.delete(nombre));
    router.replace(`${ruta}?${nuevos.toString()}`, { scroll: false });
  }

  return (
    <div className="flex flex-1 flex-wrap items-center gap-2">
      <div className="relative w-full sm:w-56">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          placeholder="Buscar por título"
          aria-label="Buscar tareas por título"
          className="control pl-9"
        />
      </div>
      <select
        aria-label="Filtrar por prioridad"
        value={parametros.get("prioridad") ?? ""}
        onChange={(evento) => aplicar("prioridad", evento.target.value)}
        className="control w-auto"
      >
        <option value="">Toda prioridad</option>
        {PRIORIDADES.map((prioridad) => (
          <option key={prioridad} value={prioridad}>
            Prioridad {NOMBRE_PRIORIDAD[prioridad].toLowerCase()}
          </option>
        ))}
      </select>
      <select
        aria-label="Filtrar por responsable"
        value={parametros.get("responsableId") ?? ""}
        onChange={(evento) => aplicar("responsableId", evento.target.value)}
        className="control w-auto"
      >
        <option value="">Todo el equipo</option>
        {miembros.map((miembro) => (
          <option key={miembro.id} value={miembro.id}>
            {miembro.nombre}
          </option>
        ))}
      </select>
      {etiquetas.length > 0 && (
        <select
          aria-label="Filtrar por etiqueta"
          value={parametros.get("etiquetaId") ?? ""}
          onChange={(evento) => aplicar("etiquetaId", evento.target.value)}
          className="control w-auto"
        >
          <option value="">Toda etiqueta</option>
          {etiquetas.map((etiqueta) => (
            <option key={etiqueta.id} value={etiqueta.id}>
              {etiqueta.nombre}
            </option>
          ))}
        </select>
      )}
      {hayFiltros && (
        <button type="button" onClick={limpiar} className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm text-slate-500 hover:text-slate-900">
          <X className="size-4" aria-hidden /> Limpiar filtros
        </button>
      )}
    </div>
  );
}
