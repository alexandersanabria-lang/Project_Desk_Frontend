import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Search, Users } from "lucide-react";
import { pedirApi } from "@/lib/api";
import { obtenerUsuarioActual } from "@/lib/usuario";
import { COLOR_ROL, NOMBRE_ROL, ROLES, formatearMomento } from "@/lib/formato";
import type { Usuario } from "@/lib/tipos";
import { EncabezadoPagina } from "@/components/ui/EncabezadoPagina";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { Avatar } from "@/components/ui/Avatar";
import { clasesBoton } from "@/components/ui/estilosBoton";
import { BotonEstadoUsuario, SelectorRol } from "@/components/usuarios/ControlesUsuario";

export const metadata: Metadata = { title: "Usuarios" };

// RF-08 a RF-11: gestión de cuentas (solo ADMIN)
export default async function PaginaUsuarios({ searchParams }: PageProps<"/usuarios">) {
  const usuarioActual = await obtenerUsuarioActual();
  if (usuarioActual.rol !== "ADMIN") notFound();

  const { buscar } = await searchParams;
  const busqueda = typeof buscar === "string" ? buscar.trim() : "";
  const usuarios = await pedirApi<Usuario[]>(`/usuarios${busqueda ? `?buscar=${encodeURIComponent(busqueda)}` : ""}`);

  const resumen = ROLES.map((rol) => ({ rol, total: usuarios.filter((usuario) => usuario.rol === rol).length }));

  return (
    <>
      <EncabezadoPagina
        titulo="Usuarios"
        descripcion="Asigna el rol de cada persona y activa o desactiva cuentas. Las cuentas nuevas se registran como miembro."
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Búsqueda por nombre o correo (formulario GET: el texto queda en la URL) */}
        <form className="flex w-full gap-2 sm:w-auto" role="search">
          <div className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input type="search" name="buscar" defaultValue={busqueda} placeholder="Buscar por nombre o correo" aria-label="Buscar usuarios" className="control pl-9" />
          </div>
          <button type="submit" className={clasesBoton()}>
            Buscar
          </button>
        </form>
        <p className="flex flex-wrap gap-2 text-xs text-slate-500">
          {resumen.map(({ rol, total }) => (
            <Insignia key={rol} color={COLOR_ROL[rol]}>
              {NOMBRE_ROL[rol]}: {total}
            </Insignia>
          ))}
        </p>
      </div>

      {usuarios.length === 0 ? (
        <EstadoVacio icono={Users} titulo="Sin resultados" descripcion={`Nadie coincide con "${busqueda}". Prueba con otro nombre o correo.`} />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Persona</th>
                <th className="px-5 py-3 font-medium">Rol</th>
                <th className="px-5 py-3 font-medium">Estado</th>
                <th className="px-5 py-3 font-medium">Registro</th>
                <th className="px-5 py-3 text-right font-medium">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usuarios.map((usuario) => {
                const esUnoMismo = usuario.id === usuarioActual.id;
                return (
                  <tr key={usuario.id} className={usuario.activo ? "" : "bg-slate-50/60"}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar nombre={usuario.nombre} />
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {usuario.nombre} {esUnoMismo && <span className="font-normal text-slate-400">(tú)</span>}
                          </p>
                          <p className="truncate text-xs text-slate-500">{usuario.correo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <SelectorRol usuario={usuario} esUnoMismo={esUnoMismo} />
                    </td>
                    <td className="px-5 py-3">
                      {usuario.activo ? (
                        <Insignia color="bg-emerald-50 text-emerald-700 ring-emerald-200">Activa</Insignia>
                      ) : (
                        <Insignia color="bg-slate-100 text-slate-500 ring-slate-200">Desactivada</Insignia>
                      )}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500">{formatearMomento(usuario.creadoEn)}</td>
                    <td className="px-5 py-3 text-right">
                      <BotonEstadoUsuario usuario={usuario} esUnoMismo={esUnoMismo} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
