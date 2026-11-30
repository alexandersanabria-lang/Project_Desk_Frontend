"use client";

import { useTransition } from "react";
import { UserCheck, UserX } from "lucide-react";
import { cambiarEstadoUsuario, cambiarRol } from "@/app/acciones/administracion";
import { useAvisos } from "@/components/ui/Avisos";
import { ConfirmarAccion } from "@/components/ui/ConfirmarAccion";
import { Boton } from "@/components/ui/Boton";
import { NOMBRE_ROL, ROLES } from "@/lib/formato";
import type { Rol, Usuario } from "@/lib/tipos";

// RF-09: cambiar el rol de una cuenta
export function SelectorRol({ usuario, esUnoMismo }: { usuario: Usuario; esUnoMismo: boolean }) {
  const [procesando, iniciarTransicion] = useTransition();
  const avisar = useAvisos();

  return (
    <select
      aria-label={`Rol de ${usuario.nombre}`}
      value={usuario.rol}
      disabled={procesando || esUnoMismo}
      title={esUnoMismo ? "No puedes cambiar tu propio rol" : undefined}
      onChange={(evento) => {
        const rol = evento.target.value as Rol;
        iniciarTransicion(async () => {
          const resultado = await cambiarRol(usuario.id, rol);
          if (resultado?.error) avisar(resultado.error, "error");
          else avisar(`${usuario.nombre} ahora es ${NOMBRE_ROL[rol].toLowerCase()}`);
        });
      }}
      className="control w-40 py-1.5 text-[13px]"
    >
      {ROLES.map((rol) => (
        <option key={rol} value={rol}>
          {NOMBRE_ROL[rol]}
        </option>
      ))}
    </select>
  );
}

// RF-10: activar o desactivar una cuenta (desactivar pide confirmación)
export function BotonEstadoUsuario({ usuario, esUnoMismo }: { usuario: Usuario; esUnoMismo: boolean }) {
  const [procesando, iniciarTransicion] = useTransition();
  const avisar = useAvisos();

  if (esUnoMismo) return <span className="text-xs text-slate-400">Tu cuenta</span>;

  if (!usuario.activo) {
    return (
      <Boton
        tamano="pequeno"
        disabled={procesando}
        onClick={() =>
          iniciarTransicion(async () => {
            const resultado = await cambiarEstadoUsuario(usuario.id, true);
            if (resultado?.error) avisar(resultado.error, "error");
            else if (resultado?.exito) avisar(resultado.exito);
          })
        }
      >
        <UserCheck className="size-4" aria-hidden /> Activar
      </Boton>
    );
  }

  return (
    <ConfirmarAccion
      textoBoton="Desactivar"
      icono={<UserX className="size-4" aria-hidden />}
      varianteBoton="secundario"
      titulo={`¿Desactivar la cuenta de ${usuario.nombre}?`}
      mensaje="No podrá iniciar sesión hasta que la vuelvas a activar. Sus tareas y su historial se conservan."
      textoConfirmar="Desactivar cuenta"
      accion={cambiarEstadoUsuario.bind(null, usuario.id, false)}
    />
  );
}
