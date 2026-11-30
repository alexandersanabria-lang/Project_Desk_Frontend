// Tipos de los datos que devuelve la API de Express (mismos nombres en camelCase)

export type Rol = "ADMIN" | "LIDER" | "MIEMBRO";
export type EstadoTarea = "pendiente" | "en_progreso" | "hecho";
export type Prioridad = "baja" | "media" | "alta";
export type EstadoProyecto = "activo" | "finalizado" | "archivado";

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: Rol;
  activo: boolean;
  creadoEn: string;
}

export interface Etiqueta {
  id: number;
  nombre: string;
  color: string;
  totalTareas?: number;
}

export interface Miembro {
  id: number;
  nombre: string;
  correo: string;
  rol: Rol;
  activo: boolean;
  unidoEn: string;
  esLider: boolean;
}

export interface Proyecto {
  id: number;
  nombre: string;
  descripcion: string | null;
  fechaInicio: string | null;
  fechaFin: string | null;
  estado: EstadoProyecto;
  creadoEn: string;
  liderId: number;
  liderNombre: string;
  totalMiembros: number;
  totalTareas: number;
  tareasCompletadas: number;
  porcentajeAvance: number;
}

export interface ProyectoDetalle extends Proyecto {
  miembros: Miembro[];
  puedoGestionar: boolean;
}

export interface Tarea {
  id: number;
  proyectoId: number;
  proyectoNombre: string;
  titulo: string;
  descripcion: string | null;
  estado: EstadoTarea;
  prioridad: Prioridad;
  fechaLimite: string | null;
  responsableId: number | null;
  responsableNombre: string | null;
  vencida: boolean;
  creadoEn: string;
  actualizadoEn: string;
  etiquetas: Etiqueta[];
  totalComentarios: number;
}

export interface Comentario {
  id: number;
  contenido: string;
  creadoEn: string;
  tareaId: number;
  autorId: number;
  autorNombre: string;
}

export interface IntegranteProgreso {
  id: number;
  nombre: string;
  esLider: boolean;
  tareasAsignadas: number;
  tareasCompletadas: number;
  tareasEnProgreso: number;
  tareasPendientes: number;
  tareasVencidas: number;
  porcentajeAvance: number;
  trabajandoEn: string | null;
  ultimaCompletada: string | null;
}

export interface ProgresoEquipo {
  integrantes: IntegranteProgreso[];
  tareasSinAsignar: number;
}

export type TipoActividad =
  | "proyecto_creado"
  | "proyecto_editado"
  | "miembro_agregado"
  | "miembro_quitado"
  | "tarea_creada"
  | "tarea_editada"
  | "tarea_movida"
  | "tarea_completada"
  | "tarea_eliminada"
  | "comentario";

export interface Actividad {
  id: number;
  tipo: TipoActividad;
  descripcion: string;
  creadoEn: string;
  usuarioId: number | null;
  usuarioNombre: string;
}

export interface Dashboard {
  resumen: {
    totalProyectos: number;
    totalTareas: number;
    tareasCompletadas: number;
    tareasEnProgreso: number;
    tareasPendientes: number;
    tareasVencidas: number;
  };
  tareasPorEstado: { estado: EstadoTarea; total: number }[];
  tareasPorPrioridad: { prioridad: Prioridad; total: number }[];
  proximasAVencer: {
    id: number;
    titulo: string;
    estado: EstadoTarea;
    prioridad: Prioridad;
    fechaLimite: string;
    proyectoId: number;
    proyectoNombre: string;
    responsableNombre: string | null;
  }[];
  avancePorProyecto: { id: number; nombre: string; totalTareas: number; porcentajeAvance: number }[];
  tareasPorResponsable: { responsable: string; total: number; completadas: number }[];
}

// Resultado que devuelven las Server Actions a los formularios
export type ResultadoAccion = { error?: string; exito?: string } | null;
