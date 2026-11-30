import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Miga = { texto: string; href?: string };

// Mismo encabezado en todas las páginas: ruta, título, descripción y acción principal a la derecha
export function EncabezadoPagina({
  migas,
  titulo,
  descripcion,
  acciones,
}: {
  migas?: Miga[];
  titulo: string;
  descripcion?: string;
  acciones?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {migas && migas.length > 0 && (
          <nav aria-label="Ruta" className="mb-1 flex items-center gap-1 text-xs text-slate-500">
            {migas.map((miga, indice) => (
              <span key={miga.texto} className="flex items-center gap-1">
                {indice > 0 && <ChevronRight className="size-3" aria-hidden />}
                {miga.href ? (
                  <Link href={miga.href} className="hover:text-slate-800">
                    {miga.texto}
                  </Link>
                ) : (
                  <span>{miga.texto}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="truncate text-2xl font-semibold tracking-tight text-slate-900">{titulo}</h1>
        {descripcion && <p className="mt-1 text-sm text-slate-500">{descripcion}</p>}
      </div>
      {acciones && <div className="flex shrink-0 flex-wrap gap-2">{acciones}</div>}
    </header>
  );
}
