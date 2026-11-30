"use client";

import { actualizarPerfil, cambiarClave } from "@/app/acciones/auth";
import { BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";
import { useFormularioAccion } from "@/components/ui/useFormularioAccion";
import { NOMBRE_ROL } from "@/lib/formato";
import type { Usuario } from "@/lib/tipos";

// RF-06: datos personales (el correo y el rol no se cambian aquí)
export function FormularioDatos({ usuario }: { usuario: Usuario }) {
  const [resultado, enviar] = useFormularioAccion(actualizarPerfil);

  return (
    <form action={enviar} className="space-y-4 p-5">
      <Campo etiqueta="Nombre completo" htmlFor="nombre">
        <input id="nombre" name="nombre" required minLength={2} maxLength={100} defaultValue={usuario.nombre} className="control" />
      </Campo>
      <Campo etiqueta="Correo" htmlFor="correo" ayuda="El correo con el que inicias sesión no se puede cambiar.">
        <input id="correo" value={usuario.correo} disabled className="control" />
      </Campo>
      <Campo etiqueta="Rol" htmlFor="rol" ayuda="Solo un administrador puede cambiar tu rol.">
        <input id="rol" value={NOMBRE_ROL[usuario.rol]} disabled className="control" />
      </Campo>
      <MensajeError mensaje={resultado?.error} />
      <div className="flex justify-end">
        <BotonEnviar>Guardar cambios</BotonEnviar>
      </div>
    </form>
  );
}

// RF-06: cambio de contraseña (pide la actual por seguridad)
export function FormularioClave() {
  const [resultado, enviar] = useFormularioAccion(cambiarClave);

  return (
    <form action={enviar} className="space-y-4 p-5">
      <Campo etiqueta="Contraseña actual" htmlFor="claveActual">
        <input id="claveActual" name="claveActual" type="password" required autoComplete="current-password" className="control" />
      </Campo>
      <Campo etiqueta="Nueva contraseña" htmlFor="claveNueva" ayuda="Mínimo 8 caracteres.">
        <input id="claveNueva" name="claveNueva" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className="control" />
      </Campo>
      <Campo etiqueta="Confirmar nueva contraseña" htmlFor="confirmarClave">
        <input id="confirmarClave" name="confirmarClave" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className="control" />
      </Campo>
      <MensajeError mensaje={resultado?.error} />
      <div className="flex justify-end">
        <BotonEnviar>Cambiar contraseña</BotonEnviar>
      </div>
    </form>
  );
}
