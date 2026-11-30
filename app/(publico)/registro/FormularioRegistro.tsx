"use client";

import { useActionState } from "react";
import { registrarse } from "@/app/acciones/auth";
import { BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";

export function FormularioRegistro() {
  const [resultado, enviar] = useActionState(registrarse, null);

  return (
    <form action={enviar} className="mt-6 space-y-4">
      <Campo etiqueta="Nombre completo" htmlFor="nombre">
        <input id="nombre" name="nombre" required minLength={2} maxLength={100} autoComplete="name" placeholder="María López" className="control" />
      </Campo>
      <Campo etiqueta="Correo" htmlFor="correo">
        <input id="correo" name="correo" type="email" required autoComplete="email" placeholder="nombre@empresa.com" className="control" />
      </Campo>
      <Campo etiqueta="Contraseña" htmlFor="clave" ayuda="Mínimo 8 caracteres.">
        <input id="clave" name="clave" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className="control" />
      </Campo>
      <Campo etiqueta="Confirmar contraseña" htmlFor="confirmarClave">
        <input id="confirmarClave" name="confirmarClave" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className="control" />
      </Campo>
      <MensajeError mensaje={resultado?.error} />
      <BotonEnviar className="w-full" textoCargando="Creando cuenta…">
        Crear cuenta
      </BotonEnviar>
    </form>
  );
}
