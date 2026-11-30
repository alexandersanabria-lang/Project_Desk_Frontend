"use server";

// Server Actions: se ejecutan en el servidor de Next.js, nunca en el navegador.
// Desde aquí se llama a Express y se guarda el token en una cookie HttpOnly.

import { redirect } from "next/navigation";
import { ErrorApi, pedirApi } from "@/lib/api";
import { ejecutar, texto } from "@/lib/acciones";
import { borrarToken, guardarToken } from "@/lib/sesion";
import type { ResultadoAccion, Usuario } from "@/lib/tipos";

type RespuestaSesion = { token: string; usuario: Usuario };

// RF-02
export async function iniciarSesion(_anterior: ResultadoAccion, datos: FormData): Promise<ResultadoAccion> {
  try {
    const { token } = await pedirApi<RespuestaSesion>("/auth/login", {
      metodo: "POST",
      conSesion: false,
      cuerpo: { correo: texto(datos, "correo"), clave: datos.get("clave") },
    });
    await guardarToken(token);
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error;
  }
  redirect("/panel");
}

// RF-01
export async function registrarse(_anterior: ResultadoAccion, datos: FormData): Promise<ResultadoAccion> {
  if (datos.get("clave") !== datos.get("confirmarClave")) {
    return { error: "Las contraseñas no coinciden" };
  }
  try {
    const { token } = await pedirApi<RespuestaSesion>("/auth/registro", {
      metodo: "POST",
      conSesion: false,
      cuerpo: { nombre: texto(datos, "nombre"), correo: texto(datos, "correo"), clave: datos.get("clave") },
    });
    await guardarToken(token);
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error;
  }
  redirect("/panel");
}

// RF-03
export async function cerrarSesion() {
  await borrarToken();
  redirect("/login");
}

// RF-06
export async function actualizarPerfil(_anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi("/auth/perfil", { metodo: "PUT", cuerpo: { nombre: texto(datos, "nombre") } }),
    "Perfil actualizado"
  );
}

export async function cambiarClave(_anterior: ResultadoAccion, datos: FormData) {
  if (datos.get("claveNueva") !== datos.get("confirmarClave")) {
    return { error: "La nueva contraseña y su confirmación no coinciden" };
  }
  return ejecutar(
    () =>
      pedirApi("/auth/clave", {
        metodo: "PATCH",
        cuerpo: { claveActual: datos.get("claveActual"), claveNueva: datos.get("claveNueva") },
      }),
    "Contraseña actualizada"
  );
}
