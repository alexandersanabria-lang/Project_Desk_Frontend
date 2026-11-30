# Project Desk · Frontend (web)

Interfaz web del sistema de gestión de tareas y proyectos **Project Desk** (DAWA · Laboratorio N.º 16).
La API (Express) está en su propio repositorio.

**Tecnologías:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react · recharts · @dnd-kit/core

## Cómo se comunica con la API

```
Navegador → Next.js (servidor) → fetch con "Authorization: Bearer <token>" → Express → PostgreSQL
```

- Las páginas se arman en el **servidor de Next.js** (Server Components) y piden los datos a la API con `lib/api.ts → pedirApi()`.
- Los formularios usan **Server Actions** (`app/acciones/`), que también se ejecutan en el servidor.
- El token JWT se guarda en una **cookie HttpOnly**: el JavaScript del navegador no puede leerlo y el navegador nunca llama directo a Express.
- `proxy.ts` envía al login a quien entra sin sesión.

## Instalación y ejecución

Requiere Node.js 22.9 o superior y la API encendida.

```bash
npm install
```

1. (Opcional) Si la API no está en `http://localhost:4000`, copia `.env.example` como `.env.local` y cambia `API_URL`.
2. Inicia la web:
   ```bash
   npm run dev
   ```
3. Abre http://localhost:3000

### Usuarios de prueba (clave `Demo12345`)

`admin@projectdesk.com` (ADMIN) · `lider@projectdesk.com` (LIDER) · `maria@projectdesk.com` y `carlos@projectdesk.com` (MIEMBRO)

## Pantallas

| Pantalla | Quién la ve | Qué tiene |
|---|---|---|
| Panel | Todos | Indicadores, tareas por estado, avance por proyecto, próximas a vencer, carga por integrante |
| Proyectos | Todos | Proyectos con su avance, filtrados por estado. ADMIN y LÍDER crean proyectos |
| Módulo del proyecto | Miembros | Encabezado con el avance y pestañas **Tablero** (Kanban), **Equipo y progreso** y **Actividad** |
| Mis tareas | Todos | Tareas propias agrupadas por urgencia |
| Etiquetas | ADMIN y LÍDER | CRUD de etiquetas |
| Usuarios | ADMIN | Rol y activación de cuentas |
| Mi perfil | Todos | Nombre y contraseña |

## Estructura

| Carpeta | Contenido |
|---|---|
| `app/(publico)/` | Login y registro |
| `app/(app)/` | Páginas con sesión (barra superior) |
| `app/acciones/` | Server Actions que llaman a la API |
| `components/` | Componentes de la interfaz (`ui/` son los reutilizables) |
| `lib/` | Conexión con la API, sesión, tipos y formatos |

## Variable de entorno

| Variable | Uso |
|---|---|
| `API_URL` | URL de la API sin `/api` (por defecto `http://localhost:4000`). Solo la usa el servidor de Next.js |

## Tareas y reglas del equipo

Las tareas de cada integrante y las reglas obligatorias para trabajar en este repositorio están en [`ROADMAP.md`](ROADMAP.md).
