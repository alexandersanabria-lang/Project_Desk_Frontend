"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, KanbanSquare, LogOut, Menu, UserRound, X } from "lucide-react";
import { cerrarSesion } from "@/app/acciones/auth";
import { Avatar } from "./ui/Avatar";
import { NOMBRE_ROL } from "@/lib/formato";
import type { Usuario } from "@/lib/tipos";

type Enlace = { href: string; texto: string };

// Las opciones del menú dependen del rol: cada uno ve solo lo que puede usar
function enlacesSegunRol(usuario: Usuario): Enlace[] {
  const enlaces: Enlace[] = [
    { href: "/panel", texto: "Panel" },
    { href: "/proyectos", texto: "Proyectos" },
    { href: "/mis-tareas", texto: "Mis tareas" },
  ];
  if (usuario.rol === "ADMIN" || usuario.rol === "LIDER") enlaces.push({ href: "/etiquetas", texto: "Etiquetas" });
  if (usuario.rol === "ADMIN") enlaces.push({ href: "/usuarios", texto: "Usuarios" });
  return enlaces;
}

export function BarraNavegacion({ usuario }: { usuario: Usuario }) {
  const rutaActual = usePathname();
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [menuUsuarioAbierto, setMenuUsuarioAbierto] = useState(false);
  const menuUsuario = useRef<HTMLDivElement>(null);
  const enlaces = enlacesSegunRol(usuario);

  const estaActivo = (href: string) => rutaActual === href || rutaActual.startsWith(`${href}/`);

  // Cierra el menú del usuario al hacer clic fuera de él
  useEffect(() => {
    function alHacerClic(evento: MouseEvent) {
      if (!menuUsuario.current?.contains(evento.target as Node)) setMenuUsuarioAbierto(false);
    }
    document.addEventListener("click", alHacerClic);
    return () => document.removeEventListener("click", alHacerClic);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/panel" className="flex shrink-0 items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <KanbanSquare className="size-4.5" aria-hidden />
          </span>
          <span className="font-semibold tracking-tight">Project Desk</span>
        </Link>

        {/* Menú principal (escritorio) */}
        <nav aria-label="Principal" className="hidden flex-1 items-center gap-1 md:flex">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              aria-current={estaActivo(enlace.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                estaActivo(enlace.href) ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {enlace.texto}
            </Link>
          ))}
        </nav>

        {/* Usuario: nombre, rol y menú con Perfil / Cerrar sesión */}
        <div ref={menuUsuario} className="relative ml-auto hidden md:block">
          <button
            type="button"
            onClick={() => setMenuUsuarioAbierto((abierto) => !abierto)}
            aria-expanded={menuUsuarioAbierto}
            className="flex items-center gap-2.5 rounded-lg py-1.5 pl-1.5 pr-2 hover:bg-slate-100"
          >
            <Avatar nombre={usuario.nombre} />
            <span className="text-left leading-tight">
              <span className="block text-sm font-medium">{usuario.nombre}</span>
              <span className="block text-xs text-slate-500">{NOMBRE_ROL[usuario.rol]}</span>
            </span>
            <ChevronDown className="size-4 text-slate-400" aria-hidden />
          </button>

          {menuUsuarioAbierto && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
              <p className="truncate px-3 py-2 text-xs text-slate-500">{usuario.correo}</p>
              <Link
                href="/perfil"
                onClick={() => setMenuUsuarioAbierto(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              >
                <UserRound className="size-4" aria-hidden /> Mi perfil
              </Link>
              <form action={cerrarSesion}>
                <button type="submit" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50">
                  <LogOut className="size-4" aria-hidden /> Cerrar sesión
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Botón de menú (celular) */}
        <button
          type="button"
          onClick={() => setMenuMovilAbierto((abierto) => !abierto)}
          aria-label={menuMovilAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuMovilAbierto}
          className="ml-auto rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        >
          {menuMovilAbierto ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {/* Menú desplegable (celular) */}
      {menuMovilAbierto && (
        <nav aria-label="Principal" className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="mb-2 flex items-center gap-3 px-2 py-3">
            <Avatar nombre={usuario.nombre} tamano="grande" />
            <div>
              <p className="text-sm font-medium">{usuario.nombre}</p>
              <p className="text-xs text-slate-500">{NOMBRE_ROL[usuario.rol]}</p>
            </div>
          </div>
          {[...enlaces, { href: "/perfil", texto: "Mi perfil" }].map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              onClick={() => setMenuMovilAbierto(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                estaActivo(enlace.href) ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {enlace.texto}
            </Link>
          ))}
          <form action={cerrarSesion}>
            <button type="submit" className="mt-1 w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-rose-600 hover:bg-rose-50">
              Cerrar sesión
            </button>
          </form>
        </nav>
      )}
    </header>
  );
}
