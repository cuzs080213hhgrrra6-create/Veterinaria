# Patitas Felices

Proyecto web profesional para la veterinaria Patitas Felices con React + Vite + Tailwind CSS en el frontend y Node.js + Express + Nodemailer en el backend.

## Estructura

- frontend/: aplicación React/Vite
- server/: API para enviar correos por formulario de contacto

## Requisitos

- Node.js 18 o superior
- npm

## Instalar frontend

```bash
cd frontend
npm install
```

## Ejecutar frontend

```bash
cd frontend
npm run dev
```

## Instalar backend

```bash
cd server
npm install
cp .env.example .env
```

## Configurar backend

Edita el archivo server/.env con tus credenciales reales de Gmail o SMTP:

```env
PORT=5000
EMAIL_USER=tu_correo@gmail.com
EMAIL_PASS=tu_contraseña_de_aplicación
EMAIL_TO=sc067877@gmail.com
```

## Ejecutar backend

```bash
cd server
npm run dev
```

## Despliegue

- Frontend: Netlify
- Backend: Render o Railway

## Notas

- El formulario de contacto apunta a http://localhost:5000/api/contact desde el frontend.
- Si el backend no está levantado, el formulario mostrará un mensaje de error.
