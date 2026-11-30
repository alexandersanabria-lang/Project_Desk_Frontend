import "server-only";
import { cache } from "react";
import { pedirApi } from "./api";
import type { Rol, Usuario } from "./tipos";

// Usuario que inició sesión. cache() hace que, aunque el layout y la página
// lo pidan, solo se consulte una vez a la API por cada carga de página.
export const obtenerUsuarioActual = cache(() => pedirApi<Usuario>("/auth/perfil"));

// ADMIN y LÍDER pueden crear proyectos y gestionar etiquetas
export function esGestor(rol: Rol) {
  return rol === "ADMIN" || rol === "LIDER";
}
