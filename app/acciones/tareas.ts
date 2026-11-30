"use server";

import { redirect } from "next/navigation";
import { ErrorApi, pedirApi } from "@/lib/api";
import { ejecutar, numero, texto } from "@/lib/acciones";
import type { EstadoTarea, ResultadoAccion } from "@/lib/tipos";

function datosDeLaTarea(datos: FormData) {
  return {
    titulo: texto(datos, "titulo"),
    descripcion: texto(datos, "descripcion"),
    prioridad: texto(datos, "prioridad") ?? "media",
    fechaLimite: texto(datos, "fechaLimite"),
    responsableId: numero(datos, "responsableId"),
    etiquetaIds: datos.getAll("etiquetaIds").map(Number),
    estado: texto(datos, "estado") ?? undefined,
  };
}

// RF-20
export async function crearTarea(proyectoId: number, _anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi(`/proyectos/${proyectoId}/tareas`, { metodo: "POST", cuerpo: datosDeLaTarea(datos) }),
    "Tarea creada"
  );
}

// RF-23 y RF-25
export async function editarTarea(tareaId: number, _anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi(`/tareas/${tareaId}`, { metodo: "PUT", cuerpo: datosDeLaTarea(datos) }),
    "Tarea actualizada"
  );
}

// RF-22: mover la tarea en el tablero o cambiar su estado desde el detalle
export async function moverTarea(tareaId: number, estado: EstadoTarea) {
  return ejecutar(
    () => pedirApi(`/tareas/${tareaId}/estado`, { metodo: "PATCH", cuerpo: { estado } }),
    "Estado actualizado"
  );
}

// RF-24: después de eliminar se cierra el detalle de la tarea
export async function eliminarTarea(tareaId: number, proyectoId: number): Promise<ResultadoAccion> {
  try {
    await pedirApi(`/tareas/${tareaId}`, { metodo: "DELETE" });
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error;
  }
  redirect(`/proyectos/${proyectoId}`);
}

// RF-32
export async function comentar(tareaId: number, _anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi(`/tareas/${tareaId}/comentarios`, { metodo: "POST", cuerpo: { contenido: texto(datos, "contenido") } }),
    "Comentario publicado"
  );
}

// RF-33
export async function eliminarComentario(comentarioId: number) {
  return ejecutar(() => pedirApi(`/comentarios/${comentarioId}`, { metodo: "DELETE" }), "Comentario eliminado");
}
