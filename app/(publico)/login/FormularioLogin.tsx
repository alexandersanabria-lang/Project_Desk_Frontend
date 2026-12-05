"use client";

import { useActionState } from "react";
import { iniciarSesion } from "@/app/acciones/auth";
import { BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";
import { CampoClave } from "@/components/ui/CampoClave";

export function FormularioLogin() {
  const [resultado, enviar] = useActionState(iniciarSesion, null);

  return (
    <form action={enviar} className="mt-6 space-y-4">
      <Campo etiqueta="Correo" htmlFor="correo">
        <input id="correo" name="correo" type="email" required autoComplete="email" placeholder="nombre@empresa.com" className="control" />
      </Campo>
      <Campo etiqueta="Contraseña" htmlFor="clave">
        <CampoClave id="clave" name="clave" required autoComplete="current-password" />
      </Campo>
      <MensajeError mensaje={resultado?.error} />
      <BotonEnviar className="w-full" textoCargando="Ingresando…">
        Ingresar
      </BotonEnviar>
    </form>
  );
}