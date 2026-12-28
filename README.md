# TaskFlow - Frontend

Interfaz para gestionar tareas y proyectos, conectada a una API REST propia.

Portfolio: https://mohamed-hadj-kacem.vercel.app

## Demo en vivo
https://taskmanager-frontend-pearl.vercel.app

La API está en el plan gratuito de Render y se duerme cuando no se usa. El primer inicio de sesión puede tardar uno o dos minutos.

## Tecnologías
- React + Vite
- Tailwind CSS
- React Router
- Axios
- Desplegado en Vercel

## Funcionalidades
- Registro e inicio de sesión
- Sesión persistente (localStorage)
- Rutas protegidas
- Modo demo sin registro: datos de ejemplo guardados solo en el navegador (`src/api/demo.js`)
- Gestión de proyectos (crear, seleccionar, borrar)
- Gestión de tareas (crear, completar, borrar, filtrar por proyecto)
- Mensajes de error cuando algo falla
- Adaptado a móvil

## Capturas

### Login
![Pantalla de inicio de sesión de TaskFlow](./screenshots/login.png)

### Dashboard
![Dashboard con la lista de proyectos y las tareas de uno de ellos](./screenshots/proyectoYtareas.png)

## Instalación local

Necesitas Node.js 20.19 o superior (o 22.12 o superior) y el [backend](https://github.com/mohamedkacem0/taskflow-backend) en marcha.

```bash
git clone https://github.com/mohamedkacem0/taskflow-frontend.git
cd taskflow-frontend
npm install
```

Crea un archivo `.env`:

```
VITE_API_URL=http://localhost:4000/api
```

```bash
npm run dev
```

La aplicación queda en http://localhost:5173.

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Arranca el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción en local |
| `npm run lint` | Revisa el código |

## Estructura

```
src/
  api/          Llamadas a la API (Axios, con el token en cada petición)
  components/   Barra de proyectos, formulario y tarea
  context/      Sesión del usuario
  pages/        Login, registro y dashboard
  App.jsx       Rutas públicas y protegidas
```

## Backend
https://github.com/mohamedkacem0/taskflow-backend
