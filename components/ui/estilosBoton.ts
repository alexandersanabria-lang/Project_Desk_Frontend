// Estilos de los botones. Están aparte (sin "use client") para poder usarlos
// también en enlaces <Link> que se ven como botón dentro de páginas del servidor.

const ESTILOS = {
  primario: "bg-indigo-600 text-white shadow-xs hover:bg-indigo-700 focus-visible:outline-indigo-600",
  secundario: "bg-white text-slate-700 ring-1 ring-slate-300 shadow-xs hover:bg-slate-50 focus-visible:outline-slate-400",
  peligro: "bg-rose-600 text-white shadow-xs hover:bg-rose-700 focus-visible:outline-rose-600",
  fantasma: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-slate-400",
};

const TAMANOS = {
  normal: "h-9 px-3.5 text-sm gap-2",
  pequeno: "h-8 px-2.5 text-[13px] gap-1.5",
};

export type VarianteBoton = keyof typeof ESTILOS;
export type TamanoBoton = keyof typeof TAMANOS;

export function clasesBoton(variante: VarianteBoton = "secundario", tamano: TamanoBoton = "normal") {
  return `inline-flex shrink-0 items-center justify-center rounded-lg font-medium transition
    focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60
    ${ESTILOS[variante]} ${TAMANOS[tamano]}`;
}
