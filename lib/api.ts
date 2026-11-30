import "server-only";
import { redirect } from "next/navigation";
import { leerToken } from "./sesion";

// URL de Express. Solo la conoce el servidor de Next.js (no empieza con NEXT_PUBLIC_).
const URL_API = process.env.API_URL ?? "http://localhost:4000";

export class ErrorApi extends Error {
  constructor(
    public estado: number,
    mensaje: string
  ) {
    super(mensaje);
  }
}

type OpcionesPeticion = {
  metodo?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  cuerpo?: unknown;
  conSesion?: boolean;
};

// Único punto por donde Next.js se comunica con Express.
// Lee el token de la cookie y lo envía como "Authorization: Bearer <token>".
export async function pedirApi<T>(ruta: string, opciones: OpcionesPeticion = {}): Promise<T> {
  const { metodo = "GET", cuerpo, conSesion = true } = opciones;
  const token = conSesion ? await leerToken() : undefined;

  let respuesta: Response;
  try {
    respuesta = await fetch(`${URL_API}/api${ruta}`, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      cache: "no-store",
    });
  } catch {
    throw new ErrorApi(503, "No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.");
  }

  // Sesión vencida o cuenta desactivada: se borra la cookie y se vuelve al login
  if (respuesta.status === 401 && conSesion) {
    redirect("/salir?motivo=sesion");
  }

  if (respuesta.status === 204) {
    return undefined as T;
  }

  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new ErrorApi(respuesta.status, datos?.error ?? "Ocurrió un error inesperado");
  }
  return datos as T;
}
