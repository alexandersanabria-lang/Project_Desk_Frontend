"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// RF-36: porcentaje de avance de cada proyecto (barras horizontales)
export function GraficoAvanceProyectos({
  datos,
}: {
  datos: { id: number; nombre: string; totalTareas: number; porcentajeAvance: number }[];
}) {
  const alto = Math.max(160, datos.length * 44);

  return (
    <div style={{ height: alto }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={datos} layout="vertical" margin={{ left: 8, right: 24, top: 4, bottom: 4 }}>
          <CartesianGrid horizontal={false} stroke="#f1f5f9" />
          <XAxis type="number" domain={[0, 100]} tickFormatter={(valor) => `${valor} %`} tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="nombre" width={130} tick={{ fontSize: 12, fill: "#334155" }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "#f8fafc" }}
            formatter={(valor, _nombre, item) => [`${valor} % (${item.payload.totalTareas} tareas)`, "Avance"]}
          />
          <Bar dataKey="porcentajeAvance" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={18} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
