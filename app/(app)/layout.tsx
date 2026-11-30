import type { ReactNode } from "react";
import { BarraNavegacion } from "@/components/BarraNavegacion";
import { ProveedorAvisos } from "@/components/ui/Avisos";
import { obtenerUsuarioActual } from "@/lib/usuario";

// Diseño de todas las páginas con sesión: barra superior + contenido centrado
export default async function LayoutApp({ children }: { children: ReactNode }) {
  const usuario = await obtenerUsuarioActual();

  return (
    <ProveedorAvisos>
      <BarraNavegacion usuario={usuario} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </ProveedorAvisos>
  );
}
