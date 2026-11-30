import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pedirApi } from "@/lib/api";
import { esGestor, obtenerUsuarioActual } from "@/lib/usuario";
import type { Etiqueta } from "@/lib/tipos";
import { EncabezadoPagina } from "@/components/ui/EncabezadoPagina";
import { GestionEtiquetas } from "@/components/etiquetas/GestionEtiquetas";

export const metadata: Metadata = { title: "Etiquetas" };

// RF-30: etiquetas compartidas por todos los proyectos (ADMIN y LÍDER)
export default async function PaginaEtiquetas() {
  const usuario = await obtenerUsuarioActual();
  if (!esGestor(usuario.rol)) notFound();

  const etiquetas = await pedirApi<Etiqueta[]>("/etiquetas");

  return (
    <div className="mx-auto max-w-3xl">
      <EncabezadoPagina
        titulo="Etiquetas"
        descripcion="Sirven para clasificar las tareas. Son las mismas para todos los proyectos."
      />
      <GestionEtiquetas etiquetas={etiquetas} />
    </div>
  );
}
