# ROADMAP · Frontend (web) · Project Desk

Este archivo dice **qué tiene que programar cada integrante en este repositorio**, **para cuándo** y **con qué reglas**.
Todo cambio en este repo debe respetar las reglas de la sección 3. Si algo no está aquí, se consulta al grupo antes de hacerlo.

**Presentación:** sábado 5 de diciembre de 2026 · **Web publicada:** https://project-desk-frontend.vercel.app

---

## 1. Estado actual

La base del frontend ya funciona: 9 pantallas, compila sin errores y está publicada en Vercel.
Sobre esa base, **cada integrante programa mejoras de su módulo**. Cada tarea indica qué programar, en qué archivos, cuándo está terminada y en qué rama trabajarla.

| Módulo | RF | Responsable | Tareas de código en este repo |
|---|---|---|---|
| 1 · Autenticación y seguridad | 01–07 | Alexander | F1.1 · F1.2 |
| 2 · Administración de usuarios | 08–11 | Piero | F2.1 · F2.2 |
| 3 · Proyectos y miembros | 12–19 | Jason | F3.1 · F3.2 |
| 4 · Tareas, asignación y Kanban | 20–29 | Diego | F4.1 · F4.2 |
| 5 · Etiquetas y comentarios | 30–33 | Eduardo | F5.1 · F5.2 |
| 6 · Dashboard y despliegue | 34–38 | Favio | F6.1 · F6.2 · revisión de PR |

Varias tareas usan una mejora del backend de la misma persona (por ejemplo, F2.1 necesita B2.1). En esos casos, **primero se publica la del backend**.

La trazabilidad completa de cada RF está en el repo general:
https://github.com/faviosolorzano/Project_Desk/blob/main/docs/TRAZABILIDAD.md

---

## 2. Tareas de código por integrante

**Fechas:** las tareas del frontend se terminan el **2 y 3 de diciembre**; el **3 de diciembre a las 20:00** se congela el código (después solo se corrigen errores); el **4** es el ensayo.

**Cómo entregar cada tarea:**
1. `git pull` y crea tu rama: `git checkout -b <rama indicada en la tarea>`.
2. Programa respetando las reglas de la sección 3 y revisa el cambio en el navegador con los usuarios de prueba.
3. Comprueba que `npx tsc --noEmit`, `npm run lint` y `npm run build` terminan sin errores.
4. Sube tu rama (`git push -u origin <rama>`) y abre un **Pull Request** hacia `main` en GitHub. Vercel genera una **vista previa** del PR para revisarlo.
5. Favio revisa y hace el merge. **Al entrar a `main`, Vercel publica solo**, por eso nadie sube directo a `main`.
6. Marca la tarea con `[x]` en este archivo.

Usuarios de prueba (clave `Demo12345`): `admin@projectdesk.com` · `lider@projectdesk.com` · `maria@projectdesk.com` · `carlos@projectdesk.com`

---

### Alexander · Autenticación y seguridad

- [x] **F1.1 · Mostrar u ocultar la contraseña** · rama `feature/alexander-ver-clave` · 2 dic
  - Crear `components/ui/CampoClave.tsx`: un campo de contraseña con un botón de ojo (`Eye` / `EyeOff` de lucide-react) para mostrarla u ocultarla.
  - Usarlo en el login, el registro y el perfil (`app/(publico)/login/`, `app/(publico)/registro/`, `components/perfil/FormulariosPerfil.tsx`).
  - **Terminado cuando:** los tres formularios lo usan y el botón tiene `aria-label` ("Mostrar contraseña" / "Ocultar contraseña").

- [ ] **F1.2 · Requisitos de la contraseña al registrarse** · rama `feature/alexander-requisitos-clave` · 3 dic · *necesita B1.2*
  - En el registro, debajo de la contraseña, mostrar la lista "8 caracteres o más · al menos una letra · al menos un número", y marcar cada requisito en verde mientras se escribe.
  - El botón "Crear cuenta" se mantiene; si falta un requisito, la API devuelve el error y se muestra como hasta ahora.
  - **Terminado cuando:** los requisitos cambian de color al escribir y coinciden con la validación de la API (B1.2).

### Piero · Administración de usuarios

- [ ] **F2.1 · Filtros y paginación en Usuarios** · rama `feature/piero-usuarios-paginacion` · 2 dic · *necesita B2.1*
  - En `app/(app)/usuarios/page.tsx`: adaptar la página al nuevo formato `{ usuarios, total, pagina, totalPaginas }`.
  - Agregar selects de **rol** y **estado** junto al buscador (los valores van en la URL: `?rol=&activo=&pagina=`).
  - Abajo de la tabla: "Mostrando 1–20 de 34" y botones **Anterior** / **Siguiente**.
  - ⚠️ Publicar **el mismo día** que B2.1, para que la pantalla no quede rota.
  - **Terminado cuando:** los filtros y las páginas funcionan juntos y se ven en la URL.

- [ ] **F2.2 · Mensaje claro al proteger al último administrador** · rama `feature/piero-ultimo-admin` · 3 dic · *necesita B2.2*
  - En `components/usuarios/ControlesUsuario.tsx`: si la API rechaza el cambio, el selector de rol vuelve a su valor anterior y se muestra el aviso de error de la API.
  - **Terminado cuando:** al intentar quitar el último ADMIN se ve el aviso y el selector no queda con el valor equivocado.

### Jason · Proyectos y miembros

- [ ] **F3.1 · Buscador de proyectos** · rama `feature/jason-buscar-proyectos` · 2 dic · *necesita B3.1*
  - En `app/(app)/proyectos/page.tsx`: agregar un campo "Buscar proyecto" junto a los filtros de estado, que use `?buscar=` de la API.
  - El filtro por estado pasa a hacerse en la API (`?estado=`) en vez de en la página.
  - Si no hay resultados, mostrar `EstadoVacio` con "No hay proyectos que coincidan con …".
  - **Terminado cuando:** la búsqueda y el filtro de estado funcionan juntos.

- [ ] **F3.2 · "Ver más" en la Actividad** · rama `feature/jason-actividad-paginada` · 2 dic · *necesita B3.2*
  - En `components/proyecto/PestanaActividad.tsx` y en la página del proyecto: mostrar las últimas 20 acciones y, si `hayMas` es verdadero, un botón **"Ver actividad anterior"** que cargue las siguientes.
  - ⚠️ Publicar **el mismo día** que B3.2.
  - **Terminado cuando:** con más de 20 acciones aparece el botón y carga las anteriores sin repetir ninguna.

### Diego · Tareas, asignación y Kanban

- [ ] **F4.1 · Aviso de "Vence hoy" en las tarjetas** · rama `feature/diego-vence-hoy` · 2 dic
  - En `components/tareas/TarjetaTarea.tsx`: si la fecha límite es hoy (hora de Perú, `hoyEnPeru()` de `lib/formato.ts`) y la tarea no está hecha, mostrar una insignia ámbar **"Vence hoy"**, además de la roja "Vencida" que ya existe.
  - El color se agrega en `lib/formato.ts`, no directo en el componente.
  - **Terminado cuando:** una tarea con fecha de hoy muestra la insignia, y una hecha no.

- [ ] **F4.2 · Fecha límite limitada en el formulario** · rama `feature/diego-fecha-limite` · 3 dic · *necesita B4.2*
  - En `components/tareas/FormularioTarea.tsx`: el campo de fecha usa `max` con la fecha de fin del proyecto (si la tiene) y lo explica en la ayuda: "Hasta el 19 dic (fin del proyecto)".
  - Pasar la fecha de fin desde la página del proyecto hasta el formulario.
  - **Terminado cuando:** el calendario no deja elegir una fecha posterior al fin del proyecto.

### Eduardo · Etiquetas y comentarios

- [ ] **F5.1 · Editar un comentario propio** · rama `feature/eduardo-editar-comentario` · 2 dic · *necesita B5.1*
  - En la sección de comentarios de `components/tareas/DetalleTarea.tsx`: un botón de lápiz en los comentarios propios que convierte el texto en un cuadro editable con **Guardar** y **Cancelar**.
  - Si el comentario fue editado, mostrar "(editado)" junto a la hora.
  - Agregar la Server Action `editarComentario` en `app/acciones/tareas.ts`.
  - **Terminado cuando:** se puede editar un comentario propio, el de otra persona no muestra el lápiz y aparece "(editado)".

- [ ] **F5.2 · Contador de caracteres y límite de etiquetas** · rama `feature/eduardo-contador-etiquetas` · 3 dic · *necesita B5.2*
  - Debajo del cuadro de comentario, mostrar "0 / 1000" y ponerlo en rojo si pasa el límite.
  - En `components/tareas/FormularioTarea.tsx`: cuando ya hay 5 etiquetas marcadas, desactivar las demás y mostrar "Máximo 5 etiquetas". Coordinar con Diego, porque comparten este archivo.
  - **Terminado cuando:** el contador avanza al escribir y no se pueden marcar más de 5 etiquetas.

### Favio · Dashboard y despliegue

- [ ] **F6.1 · Panel por proyecto** · rama `feature/favio-panel-proyecto` · 2 dic · *necesita B6.1*
  - En `app/(app)/panel/page.tsx`: un select **"Todos los proyectos / <proyecto>"** en el encabezado, que use `?proyectoId=` en la URL y en la API.
  - **Terminado cuando:** al elegir un proyecto, los indicadores y gráficos muestran solo sus datos.

- [ ] **F6.2 · Gráfico de tareas por prioridad** · rama `feature/favio-grafico-prioridad` · 3 dic
  - La API ya envía `tareasPorPrioridad` y todavía no se muestra. Crear `components/graficos/GraficoPrioridades.tsx` (barras con Recharts) usando los colores de prioridad de `lib/formato.ts`, y agregarlo al Panel.
  - **Terminado cuando:** el Panel muestra el gráfico con los totales de Alta, Media y Baja.

- [ ] **Revisión** · del 2 al 3 dic · Revisar las vistas previas de Vercel de cada Pull Request, hacer el merge y confirmar que la publicación termina bien.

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

### 3.6 Cómo debe verse el código (con ejemplos)

Todo el código nuevo debe parecerse al que ya existe. Antes de escribir, abre un componente parecido y sigue su forma.

**Nombres que digan qué son o qué hacen**

| Qué | Cómo se escribe | ✅ Así | ❌ Así no |
|---|---|---|---|
| Componentes | `PascalCase`, en español | `TarjetaTarea`, `FormularioProyecto`, `BotonNuevaTarea` | `Card`, `Comp1`, `TaskCard` |
| Variables y props | `camelCase`, en español | `proyectoId`, `tareasVisibles`, `puedoGestionar` | `data`, `items`, `p` |
| Booleanos | Empiezan con `es`, `puede`, `tiene`, `hay` | `esEdicion`, `puedeMover`, `hayFiltros` | `edit`, `flag` |
| Estado de React | `[valor, setValor]` | `[abierto, setAbierto]`, `[busqueda, setBusqueda]` | `[open, setOpen]` |
| Funciones y eventos | Verbo en español | `cerrar`, `aplicarFiltro`, `alSoltar`, `alGuardar` | `handleClick`, `onSubmitFn` |
| Server Actions | Verbo + recurso | `crearTarea`, `editarProyecto`, `quitarMiembro` | `action1`, `submit` |
| Constantes | `MAYUSCULAS` | `ESTADOS_TAREA`, `COLOR_PRIORIDAD` | `estados` |

Sin tildes ni ñ en los nombres. Los textos que ve el usuario sí llevan tildes y son claros ("Tarea creada", "No tienes permiso para…").
Los nombres propios de Next.js no se traducen (`page.tsx`, `layout.tsx`, `useState`, `params`).

**Página (componente de servidor):** pide los datos con `pedirApi()` y arma la pantalla con el orden de siempre.
```tsx
export default async function PaginaMisTareas() {
  const tareas = await pedirApi<Tarea[]>("/tareas/mias");

  return (
    <>
      <EncabezadoPagina titulo="Mis tareas" descripcion="Tareas asignadas a ti en todos tus proyectos." />
      {tareas.length === 0 ? <EstadoVacio icono={ListChecks} titulo="No tienes tareas asignadas" descripcion="…" /> : /* lista */ null}
    </>
  );
}
```

**Server Action:** recibe el formulario, llama a la API con `ejecutar()` y devuelve el mensaje.
```ts
export async function crearTarea(proyectoId: number, _anterior: ResultadoAccion, datos: FormData) {
  return ejecutar(
    () => pedirApi(`/proyectos/${proyectoId}/tareas`, { metodo: "POST", cuerpo: datosDeLaTarea(datos) }),
    "Tarea creada"
  );
}
```

**Formulario (componente de cliente):** usa `useFormularioAccion`, `Campo` con etiqueta y ayuda, `MensajeError` y `BotonEnviar`.
```tsx
const [resultado, enviar] = useFormularioAccion(crearTarea.bind(null, proyectoId), alGuardar);

<form action={enviar} className="space-y-4">
  <Campo etiqueta="Título" htmlFor="titulo">
    <input id="titulo" name="titulo" required className="control" />
  </Campo>
  <MensajeError mensaje={resultado?.error} />
  <BotonEnviar>Crear tarea</BotonEnviar>
</form>
```

**Lo que no se hace:**
```tsx
// ❌ Llamar a Express desde el navegador
"use client";
fetch("https://project-desk-backend-anbt.onrender.com/api/tareas");   // ✅ Server Action + pedirApi()

// ❌ Guardar el token en el navegador
localStorage.setItem("token", token);                                  // ✅ cookie HttpOnly (lib/sesion.ts)

// ❌ Colores o textos de estados escritos a mano en un componente
<span className="bg-green-100">Hecho</span>                            // ✅ COLOR_ESTADO_TAREA y NOMBRE_ESTADO_TAREA de lib/formato.ts

// ❌ Botones, modales o confirmaciones hechos desde cero
<button style={{ background: "red" }} onClick={() => confirm("¿Seguro?")}>   // ✅ Boton, Modal y ConfirmarAccion de components/ui
```

**Comentarios:** solo para explicar el **por qué**, en una línea.
```tsx
// La cookie es HttpOnly: el JavaScript del navegador no puede leerla, así un script malicioso no puede robar el token.
```

### 3.7 Antes de subir un cambio
1. `npm run dev` funciona y revisaste el cambio en el navegador.
2. `npx tsc --noEmit` y `npm run lint` sin errores.
3. `npm run build` termina bien (es lo que hace Vercel al publicar).
4. No subes `.env.local` (`git status` no debe mostrarlo).
5. Actualizas este ROADMAP.
6. Subes tu rama y abres un Pull Request hacia `main` (nunca se sube directo a `main`: lo que entra a `main` se publica solo en Vercel).

### 3.8 Commits y push cuando se usa un asistente de programación
Si trabajas con un asistente o agente de programación en este repositorio:
- El asistente **no ejecuta** `git add`, `git commit`, `git push`, `git merge`, `git rebase`, `git reset` ni ningún comando que cambie el historial o el repositorio remoto.
- Al terminar, el asistente **solo propone**: un resumen de lo que cambió, el mensaje de commit sugerido y los comandos para subirlo.
- **Tú** revisas los cambios (`git status` y `git diff`) y ejecutas el commit y el push.
- Los mensajes de commit llevan solo la descripción del cambio: **sin firmas ni líneas de coautoría** (`Co-Authored-By`, "Generated with"…). El autor del commit es el integrante que lo sube.
