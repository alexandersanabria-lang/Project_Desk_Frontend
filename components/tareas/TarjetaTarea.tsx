import { CalendarDays, MessageSquare } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Insignia } from "@/components/ui/Insignia";
import { COLOR_PRIORIDAD, NOMBRE_PRIORIDAD, formatearFecha } from "@/lib/formato";
import type { Tarea } from "@/lib/tipos";

// Contenido de una tarea en el tablero: título, prioridad, etiquetas, fecha y responsable
export function TarjetaTarea({ tarea }: { tarea: Tarea }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium leading-snug text-slate-900">{tarea.titulo}</p>

      <div className="flex flex-wrap items-center gap-1.5">
        {tarea.vencida && <Insignia color="bg-rose-600 text-white ring-rose-600">Vencida</Insignia>}
        <Insignia color={COLOR_PRIORIDAD[tarea.prioridad]}>{NOMBRE_PRIORIDAD[tarea.prioridad]}</Insignia>
        {tarea.etiquetas.map((etiqueta) => (
          <span key={etiqueta.id} className="inline-flex items-center gap-1 text-xs text-slate-500">
            <span className="size-2 rounded-full" style={{ backgroundColor: etiqueta.color }} />
            {etiqueta.nombre}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-3">
          <span className={`flex items-center gap-1 ${tarea.vencida ? "font-medium text-rose-600" : ""}`}>
            <CalendarDays className="size-3.5" aria-hidden />
            {formatearFecha(tarea.fechaLimite)}
          </span>
          {tarea.totalComentarios > 0 && (
            <span className="flex items-center gap-1" title="Comentarios">
              <MessageSquare className="size-3.5" aria-hidden /> {tarea.totalComentarios}
            </span>
          )}
        </span>
        {tarea.responsableNombre ? (
          <Avatar nombre={tarea.responsableNombre} tamano="pequeno" />
        ) : (
          <span className="italic text-slate-400">Sin asignar</span>
        )}
      </div>
    </div>
  );
}
