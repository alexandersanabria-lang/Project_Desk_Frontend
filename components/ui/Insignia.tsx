import type { ReactNode } from "react";

// Etiqueta pequeña de color (estado, prioridad, rol). Los colores vienen de lib/formato.ts
export function Insignia({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${color}`}>
      {children}
    </span>
  );
}
