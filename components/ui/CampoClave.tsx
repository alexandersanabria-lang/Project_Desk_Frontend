"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { Boton } from "./Boton";

// El botón no hace envío (type="button"), así que no manda el formulario al hacer clic en el ojo.
export function CampoClave({ className = "", ...props }: Omit<ComponentProps<"input">, "type">) {
  const [visible, setVisible] = useState(false);
  const etiqueta = visible ? "Ocultar contraseña" : "Mostrar contraseña";

  return (
    <div className="relative">
      <input {...props} type={visible ? "text" : "password"} className={`control pr-11 ${className}`} />
      <Boton
        variante="fantasma"
        tamano="pequeno"
        aria-label={etiqueta}
        title={etiqueta}
        onClick={() => setVisible(!visible)}
        className="absolute right-1 top-1/2 -translate-y-1/2"
      >
        {visible ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
      </Boton>
    </div>
  );
}