
# TaskFlow - Frontend

Interfaz para gestionar tareas y proyectos, conectada a una API REST propia.

## Demo en vivo
https://taskmanager-frontend-pearl.vercel.app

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

## Instalación local

bash
git clone https://github.com/mohamedkacem0/taskflow-frontend.git
cd taskflow-frontend
npm install


Crea un archivo `.env`:

VITE_API_URL=http://localhost:4000/api


bash
npm run dev


## Backend
https://github.com/mohamedkacem0/taskflow-backend

## Capturas

### Login
![Login](./screenshots/login.png)

### Dashboard
![Dashboard](./screenshots/proyectoYtareas.png)
