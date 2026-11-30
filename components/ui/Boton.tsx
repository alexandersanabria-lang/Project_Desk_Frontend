"use client";

import { useFormStatus } from "react-dom";
import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { clasesBoton, type TamanoBoton, type VarianteBoton } from "./estilosBoton";

export type { VarianteBoton };

type PropsBoton = ComponentProps<"button"> & {
  variante?: VarianteBoton;
  tamano?: TamanoBoton;
};

export function Boton({ variante, tamano, className = "", type = "button", ...props }: PropsBoton) {
  return <button type={type} className={`${clasesBoton(variante, tamano)} ${className}`} {...props} />;
}

// Botón de envío de formulario: se desactiva y muestra un indicador mientras se guarda
export function BotonEnviar({
  children,
  textoCargando = "Guardando…",
  disabled,
  ...props
}: PropsBoton & { textoCargando?: string }) {
  const { pending } = useFormStatus();
  return (
    <Boton type="submit" variante="primario" disabled={pending || disabled} {...props}>
      {pending ? (
        <>
          <LoaderCircle className="size-4 animate-spin" aria-hidden />
          {textoCargando}
        </>
      ) : (
        children
      )}
    </Boton>
  );
}
