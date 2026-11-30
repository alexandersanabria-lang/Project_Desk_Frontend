// Textos y colores que se muestran en pantalla. Están en un solo lugar
// para que el mismo estado se vea igual en todas las páginas.

import type { EstadoProyecto, EstadoTarea, Prioridad, Rol } from "./tipos";

export const ESTADOS_TAREA: EstadoTarea[] = ["pendiente", "en_progreso", "hecho"];
export const PRIORIDADES: Prioridad[] = ["alta", "media", "baja"];
export const ROLES: Rol[] = ["ADMIN", "LIDER", "MIEMBRO"];
export const ESTADOS_PROYECTO: EstadoProyecto[] = ["activo", "finalizado", "archivado"];

export const NOMBRE_ESTADO_TAREA: Record<EstadoTarea, string> = {
  pendiente: "Pendiente",
  en_progreso: "En progreso",
  hecho: "Hecho",
};

export const NOMBRE_PRIORIDAD: Record<Prioridad, string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja",
};

export const NOMBRE_ROL: Record<Rol, string> = {
  ADMIN: "Administrador",
  LIDER: "Líder",
  MIEMBRO: "Miembro",
};

export const NOMBRE_ESTADO_PROYECTO: Record<EstadoProyecto, string> = {
  activo: "Activo",
  finalizado: "Finalizado",
  archivado: "Archivado",
};

// Colores con significado fijo (clases de Tailwind)
export const COLOR_ESTADO_TAREA: Record<EstadoTarea, string> = {
  pendiente: "bg-slate-100 text-slate-700 ring-slate-200",
  en_progreso: "bg-sky-50 text-sky-700 ring-sky-200",
  hecho: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

export const COLOR_PRIORIDAD: Record<Prioridad, string> = {
  alta: "bg-rose-50 text-rose-700 ring-rose-200",
  media: "bg-amber-50 text-amber-700 ring-amber-200",
  baja: "bg-slate-100 text-slate-600 ring-slate-200",
};

export const COLOR_ESTADO_PROYECTO: Record<EstadoProyecto, string> = {
  activo: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  finalizado: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  archivado: "bg-slate-100 text-slate-600 ring-slate-200",
};

export const COLOR_ROL: Record<Rol, string> = {
  ADMIN: "bg-violet-50 text-violet-700 ring-violet-200",
  LIDER: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  MIEMBRO: "bg-slate-100 text-slate-600 ring-slate-200",
};

// Colores de los gráficos (mismo significado que las insignias)
export const COLOR_GRAFICO_ESTADO: Record<EstadoTarea, string> = {
  pendiente: "#94a3b8",
  en_progreso: "#0ea5e9",
  hecho: "#10b981",
};

const ZONA_HORARIA = "America/Lima";

// "2026-12-03" → "3 dic" (o "3 dic 2027" si es de otro año)
export function formatearFecha(fecha: string | null) {
  if (!fecha) return "Sin fecha";
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const valor = new Date(Date.UTC(anio, mes - 1, dia));
  const mismoAnio = anio === new Date().getFullYear();
  return valor.toLocaleDateString("es-PE", {
    day: "numeric",
    month: "short",
    year: mismoAnio ? undefined : "numeric",
    timeZone: "UTC",
  });
}

// Rango de fechas de un proyecto: "19 nov – 19 dic"
export function formatearRango(inicio: string | null, fin: string | null) {
  if (!inicio && !fin) return "Sin fechas definidas";
  if (inicio && fin) return `${formatearFecha(inicio)} – ${formatearFecha(fin)}`;
  return inicio ? `Desde ${formatearFecha(inicio)}` : `Hasta ${formatearFecha(fin)}`;
}

// Fecha y hora de un evento: "Hoy, 10:42" · "Ayer, 16:05" · "25 nov, 09:12"
export function formatearMomento(fechaIso: string) {
  const fecha = new Date(fechaIso);
  const hora = fecha.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit", timeZone: ZONA_HORARIA });
  const dia = (valor: Date) => valor.toLocaleDateString("en-CA", { timeZone: ZONA_HORARIA });

  const hoy = new Date();
  const ayer = new Date(hoy.getTime() - 24 * 60 * 60 * 1000);
  if (dia(fecha) === dia(hoy)) return `Hoy, ${hora}`;
  if (dia(fecha) === dia(ayer)) return `Ayer, ${hora}`;
  const fechaCorta = fecha.toLocaleDateString("es-PE", { day: "numeric", month: "short", timeZone: ZONA_HORARIA });
  return `${fechaCorta}, ${hora}`;
}

// Fecha de hoy en Perú como "AAAA-MM-DD" (para comparar con fechas límite)
export function hoyEnPeru() {
  return new Date().toLocaleDateString("en-CA", { timeZone: ZONA_HORARIA });
}

// "María López" → "ML"
export function iniciales(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]!.toUpperCase())
    .join("");
}

// Avatar con color estable según el nombre (siempre el mismo color para la misma persona)
const COLORES_AVATAR = [
  "bg-indigo-100 text-indigo-700",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-800",
  "bg-rose-100 text-rose-700",
  "bg-violet-100 text-violet-700",
  "bg-teal-100 text-teal-700",
];

export function colorAvatar(nombre: string) {
  const suma = [...nombre].reduce((total, letra) => total + letra.charCodeAt(0), 0);
  return COLORES_AVATAR[suma % COLORES_AVATAR.length];
}
