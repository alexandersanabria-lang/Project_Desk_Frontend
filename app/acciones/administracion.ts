"use server";

import { pedirApi } from "@/lib/api";
import { ejecutar, texto } from "@/lib/acciones";
import type { ResultadoAccion, Rol } from "@/lib/tipos";

// ---- Usuarios (solo ADMIN; Express lo vuelve a comprobar) ----

// RF-09
export async function cambiarRol(usuarioId: number, rol: Rol) {
  return ejecutar(
    () => pedirApi(`/usuarios/${usuarioId}/rol`, { metodo: "PATCH", cuerpo: { rol } }),
    "Rol actualizado"
  );
}

// RF-10
export async function cambiarEstadoUsuario(usuarioId: number, activo: boolean) {
  return ejecutar(
    () => pedirApi(`/usuarios/${usuarioId}/estado`, { metodo: "PATCH", cuerpo: { activo } }),
    activo ? "Cuenta activada" : "Cuenta desactivada"
  );
}

// ---- Etiquetas (ADMIN y LÍDER) ----

function datosDeLaEtiqueta(datos: FormData) {
  return { nombre: texto(datos, "nombre"), color: texto(datos, "color") };
}

// RF-30
export async function crearEtiqueta(_anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(() => pedirApi("/etiquetas", { metodo: "POST", cuerpo: datosDeLaEtiqueta(datos) }), "Etiqueta creada");
}

export async function editarEtiqueta(etiquetaId: number, _anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi(`/etiquetas/${etiquetaId}`, { metodo: "PUT", cuerpo: datosDeLaEtiqueta(datos) }),
    "Etiqueta actualizada"
  );
}

export async function eliminarEtiqueta(etiquetaId: number) {
  return ejecutar(() => pedirApi(`/etiquetas/${etiquetaId}`, { metodo: "DELETE" }), "Etiqueta eliminada");
}
