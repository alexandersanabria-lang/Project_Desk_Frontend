import "server-only";
import { cookies } from "next/headers";

// Nombre de la cookie donde se guarda el token JWT
export const COOKIE_SESION = "sesion";

// 8 horas, igual que la expiración del token en la API
const DURACION_SESION_SEGUNDOS = 8 * 60 * 60;

export async function leerToken() {
  const almacen = await cookies();
  return almacen.get(COOKIE_SESION)?.value;
}

// La cookie es HttpOnly: el JavaScript del navegador no puede leerla,
// así un script malicioso (XSS) no puede robar el token.
export async function guardarToken(token: string) {
  const almacen = await cookies();
  almacen.set(COOKIE_SESION, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // solo por HTTPS en producción
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_SESION_SEGUNDOS,
  });
}

export async function borrarToken() {
  const almacen = await cookies();
  almacen.delete(COOKIE_SESION);
}
