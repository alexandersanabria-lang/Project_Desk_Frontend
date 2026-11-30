import { NextResponse, type NextRequest } from "next/server";

// Se ejecuta ANTES de mostrar cualquier página.
// Revisión rápida: ¿existe la cookie de sesión? La validación real del token
// la hace Express en cada petición (si no es válido, se cierra la sesión).

const RUTAS_PUBLICAS = ["/login", "/registro"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const tieneSesion = request.cookies.has("sesion");
  const esRutaPublica = RUTAS_PUBLICAS.includes(pathname);

  // Sin sesión → al login (RF-04)
  if (!tieneSesion && !esRutaPublica) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Con sesión, el login y el registro ya no tienen sentido → al panel
  if (tieneSesion && esRutaPublica) {
    return NextResponse.redirect(new URL("/panel", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Todas las rutas excepto archivos internos de Next, imágenes y la ruta /salir
  matcher: ["/((?!_next/static|_next/image|favicon.ico|salir).*)"],
};
