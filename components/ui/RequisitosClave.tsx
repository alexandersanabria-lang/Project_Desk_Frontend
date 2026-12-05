import { Check, Circle } from "lucide-react";

// Son las mismas reglas que valida la API en validarClave (B1.2): si cambian allá, deben cambiar aquí.
const REQUISITOS = [
  { texto: "8 caracteres o más", cumple: (clave: string) => clave.length >= 8 },
  { texto: "Al menos una letra", cumple: (clave: string) => /\p{L}/u.test(clave) },
  { texto: "Al menos un número", cumple: (clave: string) => /\d/.test(clave) },
];

export function RequisitosClave({ clave }: { clave: string }) {
  return (
    <ul className="space-y-1 pt-1 text-xs">
      {REQUISITOS.map(({ texto, cumple }) => {
        const cumplido = cumple(clave);
        return (
          <li key={texto} className={`flex items-center gap-1.5 ${cumplido ? "text-emerald-600" : "text-slate-500"}`}>
            {cumplido ? <Check className="size-3.5" aria-hidden /> : <Circle className="size-3.5" aria-hidden />}
            <span className="sr-only">{cumplido ? "Cumplido: " : "Pendiente: "}</span>
            {texto}
          </li>
        );
      })}
    </ul>
  );
}