"use server";

import { redirect } from "next/navigation";
import { ErrorApi, pedirApi } from "@/lib/api";
import { ejecutar, numero, texto } from "@/lib/acciones";
import type { Proyecto, ResultadoAccion } from "@/lib/tipos";

function datosDelProyecto(datos: FormData) {
  return {
    nombre: texto(datos, "nombre"),
    descripcion: texto(datos, "descripcion"),
    fechaInicio: texto(datos, "fechaInicio"),
    fechaFin: texto(datos, "fechaFin"),
    estado: texto(datos, "estado") ?? undefined,
  };
}

// RF-12: al crear, se entra directo al módulo del nuevo proyecto
export async function crearProyecto(_anterior: ResultadoAccion, datos: FormData): Promise<ResultadoAccion> {
  let proyecto: Proyecto;
  try {
    proyecto = await pedirApi<Proyecto>("/proyectos", { metodo: "POST", cuerpo: datosDelProyecto(datos) });
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error;
  }
  redirect(`/proyectos/${proyecto.id}`);
}

// RF-15 (el id llega con .bind desde el componente)
export async function editarProyecto(proyectoId: number, _anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi(`/proyectos/${proyectoId}`, { metodo: "PUT", cuerpo: datosDelProyecto(datos) }),
    "Proyecto actualizado"
  );
}

// RF-16
export async function eliminarProyecto(proyectoId: number): Promise<ResultadoAccion> {
  try {
    await pedirApi(`/proyectos/${proyectoId}`, { metodo: "DELETE" });
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error;
  }
  redirect("/proyectos");
}

// RF-17
export async function agregarMiembro(proyectoId: number, _anterior: ResultadoAccion, datos: FormData) {
  const usuarioId = numero(datos, "usuarioId");
  if (!usuarioId) return { error: "Selecciona a una persona de la lista" };
  return ejecutar(
    () => pedirApi(`/proyectos/${proyectoId}/miembros`, { metodo: "POST", cuerpo: { usuarioId } }),
    "Integrante agregado al equipo"
  );
}

// RF-18
export async function quitarMiembro(proyectoId: number, usuarioId: number) {
  return ejecutar(
    () => pedirApi(`/proyectos/${proyectoId}/miembros/${usuarioId}`, { metodo: "DELETE" }),
    "Integrante quitado del equipo"
  );
}

// Búsqueda de personas para agregarlas al equipo (la usa el buscador del modal)
export async function buscarPersonas(textoBusqueda: string) {
  if (textoBusqueda.trim().length < 2) return [];
  try {
    return await pedirApi<{ id: number; nombre: string; correo: string }[]>(
      `/usuarios/buscar?texto=${encodeURIComponent(textoBusqueda.trim())}`
    );
  } catch (error) {
    if (error instanceof ErrorApi) return [];
    throw error;
  }
}
