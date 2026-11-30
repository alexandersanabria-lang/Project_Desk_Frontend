import {
  ArrowRight,
  CircleCheck,
  FolderPlus,
  MessageSquare,
  Pencil,
  Plus,
  Trash2,
  UserMinus,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { formatearMomento } from "@/lib/formato";
import type { Actividad, TipoActividad } from "@/lib/tipos";

// Ícono y color de cada tipo de acción
const ESTILO_ACTIVIDAD: Record<TipoActividad, { icono: LucideIcon; color: string }> = {
  proyecto_creado: { icono: FolderPlus, color: "bg-indigo-50 text-indigo-600" },
  proyecto_editado: { icono: Pencil, color: "bg-slate-100 text-slate-500" },
  miembro_agregado: { icono: UserPlus, color: "bg-violet-50 text-violet-600" },
  miembro_quitado: { icono: UserMinus, color: "bg-slate-100 text-slate-500" },
  tarea_creada: { icono: Plus, color: "bg-slate-100 text-slate-600" },
  tarea_editada: { icono: Pencil, color: "bg-slate-100 text-slate-500" },
  tarea_movida: { icono: ArrowRight, color: "bg-sky-50 text-sky-600" },
  tarea_completada: { icono: CircleCheck, color: "bg-emerald-50 text-emerald-600" },
  tarea_eliminada: { icono: Trash2, color: "bg-rose-50 text-rose-600" },
  comentario: { icono: MessageSquare, color: "bg-amber-50 text-amber-600" },
};

// Pestaña "Actividad": qué se hizo, quién lo hizo y cuándo (lo más reciente arriba)
export function PestanaActividad({ actividad }: { actividad: Actividad[] }) {
  if (actividad.length === 0) {
    return <p className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center text-sm text-slate-500">Aún no hay actividad.</p>;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-semibold">Actividad del proyecto</h2>
        <p className="text-sm text-slate-500">Últimas {actividad.length} acciones del equipo.</p>
      </div>
      <ol className="px-5 py-2">
        {actividad.map((evento, indice) => {
          const { icono: Icono, color } = ESTILO_ACTIVIDAD[evento.tipo];
          const esUltimo = indice === actividad.length - 1;
          return (
            <li key={evento.id} className="relative flex gap-4 py-3">
              {/* Línea vertical que une los eventos */}
              {!esUltimo && <span className="absolute left-4 top-11 h-[calc(100%-2rem)] w-px bg-slate-200" aria-hidden />}
              <span className={`relative flex size-8 shrink-0 items-center justify-center rounded-full ${color}`}>
                <Icono className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1 pt-1">
                <p className="text-sm text-slate-700">
                  <span className="font-medium text-slate-900">{evento.usuarioNombre}</span> {evento.descripcion}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{formatearMomento(evento.creadoEn)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
