"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { COLOR_GRAFICO_ESTADO, NOMBRE_ESTADO_TAREA } from "@/lib/formato";
import type { EstadoTarea } from "@/lib/tipos";

// RF-35: tareas por estado (gráfico de dona con leyenda y totales)
export function GraficoEstados({ datos }: { datos: { estado: EstadoTarea; total: number }[] }) {
  const total = datos.reduce((suma, fila) => suma + fila.total, 0);
  const filas = datos.map((fila) => ({ ...fila, nombre: NOMBRE_ESTADO_TAREA[fila.estado] }));

  return (
    <div className="flex items-center gap-6">
      <div className="relative size-36 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={total ? filas : [{ nombre: "Sin tareas", total: 1 }]} dataKey="total" nameKey="nombre" innerRadius="70%" outerRadius="100%" strokeWidth={2} isAnimationActive={false}>
              {total ? filas.map((fila) => <Cell key={fila.estado} fill={COLOR_GRAFICO_ESTADO[fila.estado]} />) : <Cell fill="#e2e8f0" />}
            </Pie>
            {total > 0 && <Tooltip formatter={(valor) => [`${valor} tareas`, ""]} separator="" />}
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold">{total}</span>
          <span className="text-xs text-slate-500">tareas</span>
        </div>
      </div>
      <ul className="flex-1 space-y-2.5">
        {filas.map((fila) => (
          <li key={fila.estado} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-slate-600">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: COLOR_GRAFICO_ESTADO[fila.estado] }} />
              {fila.nombre}
            </span>
            <span className="font-medium tabular-nums">
              {fila.total}
              <span className="ml-1.5 text-xs font-normal text-slate-400">{total ? Math.round((fila.total / total) * 100) : 0} %</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
