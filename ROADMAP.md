# ROADMAP · Frontend (web) · Project Desk

Este archivo dice **qué tiene que hacer cada integrante en este repositorio**, **para cuándo** y **con qué reglas**.
Todo cambio en este repo debe respetar las reglas de la sección 3. Si algo no está aquí, se consulta al grupo antes de hacerlo.

**Presentación:** sábado 5 de diciembre de 2026 · **Web publicada:** https://project-desk-frontend.vercel.app

---

## 1. Estado actual

El frontend está **completo**: 9 pantallas, compila sin errores y ya está publicado en Vercel.
Una parte se revisó a mano en el navegador; lo que falta es **revisar el resto de pantallas**, **probar en celular y en otros navegadores** y **preparar la explicación** de cada módulo.

| Módulo | RF | Responsable | Código | Revisado en el navegador |
|---|---|---|---|---|
| 1 · Autenticación y seguridad | 01–07 | Alexander | ✅ | Login y protección de rutas sí; registro y perfil no |
| 2 · Administración de usuarios | 08–11 | Piero | ✅ | La tabla sí; cambiar rol, desactivar y buscar no |
| 3 · Proyectos y miembros | 12–19 | Jason | ✅ | Lista, crear y pestaña Equipo sí; editar, eliminar e integrantes no |
| 4 · Tareas, asignación y Kanban | 20–29 | Diego | ✅ | Tablero, arrastrar y Mis tareas sí; formulario de tarea y filtros no |
| 5 · Etiquetas y comentarios | 30–33 | Eduardo | ✅ | Publicar comentario sí; pantalla Etiquetas y borrar comentario no |
| 6 · Dashboard, despliegue y demo | 34–38 | Favio | ✅ | Panel sí; celular, Edge y Firefox no |

La trazabilidad completa de cada RF está en el repo general:
https://github.com/faviosolorzano/Project_Desk/blob/main/docs/TRAZABILIDAD.md

---

## 2. Tareas por integrante

Marca cada tarea con `[x]` cuando la termines y haz commit con el mensaje `roadmap: <tarea terminada>`.
Si encuentras un error, anota **qué hiciste, qué esperabas y qué pasó**, con una captura, y avisa al grupo antes de corregirlo.

Usuarios de prueba (clave `Demo12345`): `admin@projectdesk.com` · `lider@projectdesk.com` · `maria@projectdesk.com` · `carlos@projectdesk.com`

### Alexander · Autenticación y seguridad (RF-01 a RF-07)
**Archivos:** `app/(publico)/`, `app/acciones/auth.ts`, `app/salir/route.ts`, `proxy.ts`, `lib/sesion.ts`, `lib/api.ts`, `components/BarraNavegacion.tsx`, `app/(app)/perfil/`, `components/perfil/`

- [ ] **1 dic** · Registrar una cuenta nueva en `/registro` (también con contraseñas que no coinciden y con un correo ya usado)
- [ ] **1 dic** · En `/perfil`: cambiar el nombre y la contraseña (también con la contraseña actual incorrecta)
- [ ] **1 dic** · Cerrar sesión desde el menú del usuario y comprobar que `/panel` vuelve a pedir login
- [ ] **3 dic** · Preparar la explicación: por qué el token va en una **cookie HttpOnly**, qué hace `proxy.ts`, qué es una **Server Action** y cómo `pedirApi()` envía el token a Express

### Piero · Administración de usuarios (RF-08 a RF-11)
**Archivos:** `app/(app)/usuarios/`, `components/usuarios/ControlesUsuario.tsx`, `app/acciones/administracion.ts`

- [ ] **1 dic** · Como ADMIN, cambiar el rol de una cuenta y comprobar que el menú de esa persona cambia
- [ ] **2 dic** · Desactivar una cuenta (debe pedir confirmación), comprobar que no puede entrar y volver a activarla
- [ ] **2 dic** · Usar el buscador por nombre y por correo
- [ ] **2 dic** · Entrar a `/usuarios` como MIEMBRO y comprobar que muestra "No encontramos esta página"
- [ ] **3 dic** · Preparar la explicación: por qué el menú cambia según el rol y por qué, aun así, la seguridad real está en la API

### Jason · Proyectos y miembros (RF-12 a RF-19)
**Archivos:** `app/(app)/proyectos/`, `components/proyectos/`, `components/proyecto/`, `app/acciones/proyectos.ts`

- [ ] **1 dic** · Crear un proyecto con fechas invertidas (debe mostrar el error) y luego uno correcto
- [ ] **2 dic** · Editar el proyecto (nombre, fechas y estado) y eliminar uno (debe pedir confirmación)
- [ ] **2 dic** · En la pestaña **Equipo y progreso**: agregar un integrante con el buscador y quitar otro (sus tareas quedan sin asignar)
- [ ] **2 dic** · Revisar la pestaña **Actividad** después de esas acciones
- [ ] **3 dic** · Preparar la explicación: las 3 pestañas del módulo, cómo se calcula el avance y qué ve un miembro frente a un líder

### Diego · Tareas, asignación y Kanban (RF-20 a RF-29)
**Archivos:** `components/tareas/`, `app/(app)/mis-tareas/`, `app/acciones/tareas.ts`

- [ ] **1 dic** · Crear una tarea con responsable, fecha, prioridad y etiquetas
- [ ] **2 dic** · Abrir el detalle de una tarea, editarla y eliminarla (debe pedir confirmación)
- [ ] **2 dic** · Probar los filtros del tablero (prioridad, responsable, etiqueta y búsqueda por título) y el botón "Limpiar filtros"
- [ ] **2 dic** · Como MIEMBRO, intentar arrastrar una tarea de otra persona (no debe moverse) y mover una propia
- [ ] **3 dic** · Preparar la explicación: cómo funciona arrastrar en el Kanban (la tarjeta cambia al instante y vuelve si la API lo rechaza) y cómo se agrupa Mis tareas

### Eduardo · Etiquetas y comentarios (RF-30 a RF-33)
**Archivos:** `app/(app)/etiquetas/`, `components/etiquetas/GestionEtiquetas.tsx`, la sección de comentarios en `components/tareas/DetalleTarea.tsx`

- [ ] **1 dic** · En `/etiquetas`: crear, editar (cambiar color) y eliminar una etiqueta; intentar crear una con nombre repetido
- [ ] **2 dic** · Comentar una tarea y borrar un comentario propio; comprobar que en uno ajeno no aparece el botón de borrar
- [ ] **3 dic** · Preparar la explicación: cómo se reutilizan los componentes de `components/ui/` (Modal, ConfirmarAccion, Avisos) en todos los CRUD

### Favio · Dashboard, despliegue y demo (RF-34 a RF-38)
**Archivos:** `app/(app)/panel/`, `components/graficos/`, `components/IndicadorResumen.tsx`, `next.config.ts`

- [ ] **1 dic** · Revisar el Panel con los 3 roles (el miembro no ve "Avance por proyecto" ni "Carga por integrante")
- [ ] **2 dic** · Revisar todas las pantallas en el **celular** (menú ☰, tablero y formularios)
- [ ] **2 dic** · Revisar la web en **Edge** y **Firefox**
- [ ] **4 dic** · Dirigir el ensayo de la demo con la web publicada siguiendo la ruta de `TRAZABILIDAD.md`
- [ ] **3 dic** · Preparar la explicación: dónde se renderiza cada parte (servidor o navegador), cómo se despliega en Vercel y la variable `API_URL`

### Tareas de todo el grupo

| Tarea | Responsable | Fecha |
|---|---|---|
| Diagrama **E-R** de las 8 tablas | Piero (con Jason) | 2 dic |
| Diagrama de **arquitectura** (Next.js → Express → PostgreSQL) | Alexander (con Favio) | 2 dic |
| Diapositivas: justificación de PostgreSQL, flujo cliente-servidor, desafíos y soluciones | Eduardo y Diego (cada uno aporta su módulo) | 3 dic |
| Ensayo completo de la demo con la app publicada | Todos | 4 dic |
| Presentación | Todos | 5 dic |

---

## 3. Reglas de este repositorio (obligatorias)

Este repo es **solo el frontend**. Su marco es: **Next.js (App Router) que arma las páginas en el servidor y se comunica con la API de Express por HTTP**.

### 3.1 Qué va y qué no va aquí
- ✅ Páginas, componentes, Server Actions, estilos y la conexión con la API.
- ❌ Nada de SQL, conexión directa a la base de datos ni reglas de negocio: eso va en el repo **Project_Desk_Backend**.
- ❌ No agregar librerías nuevas sin acordarlo con el grupo (las actuales: next, react, tailwindcss, lucide-react, recharts, @dnd-kit/core, server-only).

### 3.2 Cómo se comunica con la API
```
Página (servidor) o Server Action  →  lib/api.ts → pedirApi()  →  Express  →  PostgreSQL
```
- **Toda** llamada a la API pasa por `pedirApi()`, desde el **servidor** (páginas o archivos de `app/acciones/`).
- **Nunca** llamar a Express desde el navegador (`fetch` en un componente `"use client"`), ni crear variables `NEXT_PUBLIC_` con la URL de la API.
- El token **solo** vive en la cookie HttpOnly (`lib/sesion.ts`). Nunca en `localStorage` ni en el código del navegador.
- Las validaciones y los permisos reales los hace la API. El frontend solo oculta lo que el usuario no puede usar.

### 3.3 Componentes de servidor y de cliente
- Por defecto todo es componente de **servidor**. Se usa `"use client"` solo cuando hay interacción (formularios, arrastrar, menús, gráficos).
- Desde un componente de servidor **no** se pasan funciones ni íconos como componente a uno de cliente: se pasan Server Actions con `.bind(...)` y los íconos ya dibujados (`icono={<Trash2 className="size-4" />}`).
- Un archivo `"use client"` no exporta funciones que use el servidor (por eso `clasesBoton` está en `components/ui/estilosBoton.ts`).

### 3.4 Diseño y orden de la interfaz
- Toda página empieza con `EncabezadoPagina`: ruta, título, una línea de descripción y la acción principal a la derecha.
- Barra de navegación **arriba**. Un solo color de acento (**índigo**), fondo gris claro y tarjetas blancas.
- Los textos y colores de estados, prioridades y roles salen **solo** de `lib/formato.ts`, para que se vean igual en todas las pantallas.
- Patrón CRUD único: crear y editar en `Modal`, eliminar con `ConfirmarAccion` (explicando la consecuencia), resultado con `Avisos` y listas vacías con `EstadoVacio`.
- Nada decorativo ni de relleno: cada elemento en pantalla tiene que tener un motivo.

### 3.5 Nombres y estilo
- Variables, funciones y componentes en **español**, sin tildes ni ñ: `crearTarea`, `TableroKanban`, `proyectoId`.
- Componentes en `PascalCase`, funciones y variables en `camelCase`. Los archivos propios de Next quedan como pide el framework (`page.tsx`, `layout.tsx`).
- Los textos que ve el usuario sí van con tildes y en un español claro.
- Tipos de datos de la API en `lib/tipos.ts`.

### 3.6 Antes de subir un cambio
1. `npm run dev` funciona y revisaste el cambio en el navegador.
2. `npx tsc --noEmit` y `npm run lint` sin errores.
3. `npm run build` termina bien (es lo que hace Vercel al publicar).
4. No subes `.env.local` (`git status` no debe mostrarlo).
5. Actualizas este ROADMAP.
6. `git pull` antes de `git push`. Cada `git push` a `main` se publica solo en Vercel.
