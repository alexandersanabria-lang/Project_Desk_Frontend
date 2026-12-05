"use client";

import { useActionState, useState } from "react";
import { registrarse } from "@/app/acciones/auth";
import { BotonEnviar } from "@/components/ui/Boton";
import { Campo, MensajeError } from "@/components/ui/Campo";
import { CampoClave } from "@/components/ui/CampoClave";
import { RequisitosClave } from "@/components/ui/RequisitosClave";

export function FormularioRegistro() {
  const [resultado, enviar] = useActionState(registrarse, null);
  const [clave, setClave] = useState("");

  return (
    <form action={enviar} className="mt-6 space-y-4">
      <Campo etiqueta="Nombre completo" htmlFor="nombre">
        <input id="nombre" name="nombre" required minLength={2} maxLength={100} autoComplete="name" placeholder="María López" className="control" />
      </Campo>
      <Campo etiqueta="Correo" htmlFor="correo">
        <input id="correo" name="correo" type="email" required autoComplete="email" placeholder="nombre@empresa.com" className="control" />
      </Campo>
      <Campo etiqueta="Contraseña" htmlFor="clave">
        <CampoClave
          id="clave"
          name="clave"
          required
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          value={clave}
          onChange={(evento) => setClave(evento.target.value)}
        />
        <RequisitosClave clave={clave} />
      </Campo>
      <Campo etiqueta="Confirmar contraseña" htmlFor="confirmarClave">
        <CampoClave id="confirmarClave" name="confirmarClave" required minLength={8} maxLength={72} autoComplete="new-password" />
      </Campo>
      <MensajeError mensaje={resultado?.error} />
      <BotonEnviar className="w-full" textoCargando="Creando cuenta…">
        Crear cuenta
      </BotonEnviar>
    </form>
  );
}