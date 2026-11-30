import type { Metadata } from "next";
import { obtenerUsuarioActual } from "@/lib/usuario";
import { EncabezadoPagina } from "@/components/ui/EncabezadoPagina";
import { Tarjeta, TituloTarjeta } from "@/components/ui/Tarjeta";
import { FormularioClave, FormularioDatos } from "@/components/perfil/FormulariosPerfil";

export const metadata: Metadata = { title: "Mi perfil" };

export default async function PaginaPerfil() {
  const usuario = await obtenerUsuarioActual();

  return (
    <div className="mx-auto max-w-4xl">
      <EncabezadoPagina titulo="Mi perfil" descripcion="Tus datos personales y tu contraseña." />
      <div className="grid gap-6 md:grid-cols-2">
        <Tarjeta>
          <TituloTarjeta titulo="Datos personales" descripcion="Así te ve el resto del equipo." />
          <FormularioDatos usuario={usuario} />
        </Tarjeta>
        <Tarjeta>
          <TituloTarjeta titulo="Cambiar contraseña" descripcion="Por seguridad, primero escribe la actual." />
          <FormularioClave />
        </Tarjeta>
      </div>
    </div>
  );
}
