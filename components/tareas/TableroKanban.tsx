"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { startTransition, useOptimistic } from "react";
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { moverTarea } from "@/app/acciones/tareas";
import { useAvisos } from "@/components/ui/Avisos";
import { COLOR_GRAFICO_ESTADO, ESTADOS_TAREA, NOMBRE_ESTADO_TAREA } from "@/lib/formato";
import type { EstadoTarea, Tarea } from "@/lib/tipos";
import { TarjetaTarea } from "./TarjetaTarea";

// RF-21 y RF-22: tablero de 3 columnas. Se arrastra una tarea para cambiar su estado.
// Solo se pueden arrastrar las tareas que el usuario tiene permiso de mover.
export function TableroKanban({
  tareas,
  puedoGestionar,
  usuarioId,
}: {
  tareas: Tarea[];
  puedoGestionar: boolean;
  usuarioId: number;
}) {
  const avisar = useAvisos();

  // Actualización optimista: la tarjeta cambia de columna al instante;
  // si la API rechaza el cambio, vuelve sola a su lugar.
  const [tareasVisibles, moverEnPantalla] = useOptimistic(
    tareas,
    (actuales, cambio: { id: number; estado: EstadoTarea }) =>
      actuales.map((tarea) =>
        tarea.id === cambio.id
          ? { ...tarea, estado: cambio.estado, vencida: cambio.estado === "hecho" ? false : tarea.vencida }
          : tarea
      )
  );

  const puedeMover = (tarea: Tarea) => puedoGestionar || tarea.responsableId === usuarioId;

  // Pequeña distancia antes de arrastrar: así un clic normal abre el detalle
  const sensores = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } })
  );

  function alSoltar(evento: DragEndEvent) {
    const tarea = tareas.find((t) => t.id === Number(evento.active.id));
    const nuevoEstado = evento.over?.id as EstadoTarea | undefined;
    if (!tarea || !nuevoEstado || tarea.estado === nuevoEstado) return;

    startTransition(async () => {
      moverEnPantalla({ id: tarea.id, estado: nuevoEstado });
      const resultado = await moverTarea(tarea.id, nuevoEstado);
      if (resultado?.error) avisar(resultado.error, "error");
      else avisar(`"${tarea.titulo}" pasó a ${NOMBRE_ESTADO_TAREA[nuevoEstado]}`);
    });
  }

  return (
    <DndContext sensors={sensores} onDragEnd={alSoltar}>
      <div className="grid gap-4 lg:grid-cols-3">
        {ESTADOS_TAREA.map((estado) => (
          <Columna
            key={estado}
            estado={estado}
            tareas={tareasVisibles.filter((tarea) => tarea.estado === estado)}
            puedeMover={puedeMover}
          />
        ))}
      </div>
    </DndContext>
  );
}

function Columna({
  estado,
  tareas,
  puedeMover,
}: {
  estado: EstadoTarea;
  tareas: Tarea[];
  puedeMover: (tarea: Tarea) => boolean;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: estado });

  return (
    <section
      ref={setNodeRef}
      aria-label={NOMBRE_ESTADO_TAREA[estado]}
      className={`flex min-h-64 flex-col rounded-xl bg-slate-100/80 p-3 ring-2 ring-inset transition ${
        isOver ? "bg-indigo-50 ring-indigo-300" : "ring-transparent"
      }`}
    >
      <header className="mb-3 flex items-center justify-between px-1">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <span className="size-2.5 rounded-full" style={{ backgroundColor: COLOR_GRAFICO_ESTADO[estado] }} />
          {NOMBRE_ESTADO_TAREA[estado]}
        </h3>
        <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium tabular-nums text-slate-500 ring-1 ring-slate-200">
          {tareas.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-2.5">
        {tareas.map((tarea) => (
          <TarjetaArrastrable key={tarea.id} tarea={tarea} arrastrable={puedeMover(tarea)} />
        ))}
        {tareas.length === 0 && (
          <p className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-300 py-8 text-xs text-slate-400">
            Sin tareas
          </p>
        )}
      </div>
    </section>
  );
}

function TarjetaArrastrable({ tarea, arrastrable }: { tarea: Tarea; arrastrable: boolean }) {
  const parametros = useSearchParams();
  const { setNodeRef, listeners, transform, isDragging } = useDraggable({
    id: tarea.id,
    disabled: !arrastrable,
  });

  // El detalle se abre con ?tarea=ID, conservando los filtros actuales
  const enlace = new URLSearchParams(parametros.toString());
  enlace.set("tarea", String(tarea.id));

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      style={transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined}
      className={`rounded-lg border bg-white shadow-xs transition-shadow ${
        isDragging ? "relative z-10 rotate-1 border-indigo-300 shadow-lg" : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
      } ${arrastrable ? "cursor-grab active:cursor-grabbing" : ""} ${tarea.estado === "hecho" ? "opacity-80" : ""}`}
    >
      <Link href={`?${enlace.toString()}`} scroll={false} className="block p-3.5" draggable={false}>
        <TarjetaTarea tarea={tarea} />
      </Link>
    </div>
  );
}
