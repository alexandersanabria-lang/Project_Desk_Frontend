import type { ReactNode } from "react";

// Envoltura de un campo de formulario: etiqueta arriba, ayuda o error abajo.
export function Campo({
  etiqueta,
  htmlFor,
  ayuda,
  opcional,
  children,
}: {
  etiqueta: string;
  htmlFor: string;
  ayuda?: string;
  opcional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="flex items-baseline justify-between text-sm font-medium text-slate-700">
        {etiqueta}
        {opcional && <span className="text-xs font-normal text-slate-400">Opcional</span>}
      </label>
      {children}
      {ayuda && <p className="text-xs text-slate-500">{ayuda}</p>}
    </div>
  );
}

// Mensaje de error del formulario (lo que responde la API)
export function MensajeError({ mensaje }: { mensaje?: string }) {
  if (!mensaje) return null;
  return (
    <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-inset ring-rose-200">
      {mensaje}
    </p>
  );
}
