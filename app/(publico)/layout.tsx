import { KanbanSquare } from "lucide-react";
import type { ReactNode } from "react";

// Diseño de las páginas sin sesión: logo arriba y tarjeta centrada
export default function LayoutPublico({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12">
      <div className="mb-8 flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <KanbanSquare className="size-5" aria-hidden />
        </span>
        <span className="text-lg font-semibold tracking-tight">Project Desk</span>
      </div>
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">{children}</div>
      <p className="mt-6 text-xs text-slate-400">Gestión de tareas y proyectos en equipo</p>
    </main>
  );
}
