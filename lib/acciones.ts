import "server-only";
import { refresh } from "next/cache";
import { ErrorApi } from "./api";
import type { ResultadoAccion } from "./tipos";

// Ejecuta una operación contra la API y la convierte en un resultado para el formulario:
// - si la API responde con error → { error: "mensaje de la API" }
// - si sale bien → refresca la página (datos nuevos) y devuelve { exito: "mensaje" }
export async function ejecutar(operacion: () => Promise<unknown>, mensajeExito: string): Promise<ResultadoAccion> {
  try {
    await operacion();
  } catch (error) {
    if (error instanceof ErrorApi) return { error: error.message };
    throw error; // otros errores (incluida la redirección de sesión vencida) siguen su curso
  }
  refresh();
  return { exito: mensajeExito };
}

// Lee un campo de texto del formulario (vacío → null)
export function texto(datos: FormData, campo: string) {
  const valor = datos.get(campo);
  if (typeof valor !== "string") return null;
  const limpio = valor.trim();
  return limpio === "" ? null : limpio;
}

// Lee un campo numérico (id) del formulario (vacío → null)
export function numero(datos: FormData, campo: string) {
  const valor = texto(datos, campo);
  return valor === null ? null : Number(valor);
}
