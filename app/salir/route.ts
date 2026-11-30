import { NextResponse, type NextRequest } from "next/server";
import { borrarToken } from "@/lib/sesion";

// Borra la cookie de sesión y vuelve al login.
// Se usa cuando la API responde 401 (token vencido o cuenta desactivada).
export async function GET(request: NextRequest) {
  await borrarToken();
  const motivo = request.nextUrl.searchParams.get("motivo");
  const destino = new URL("/login", request.url);
  if (motivo) destino.searchParams.set("motivo", motivo);
  return NextResponse.redirect(destino);
}
