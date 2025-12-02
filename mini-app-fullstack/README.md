# Instrucciones para ejecutar el proyecto

## Paso 1. Backend

1. Navega a la carpeta del backend
    cd mini-app-fullstack/backend

2. Crea y activa un entorno virtual
    python -m venv venv
    .\venv\Scripts\activate

3. Instala las dependencias
    pip install -r requirements.txt

4. Levanta el servidor
    uvicorn main:app --reload

## Paso 2. Poblar la Base de Datos

1. Abre tu navegador y ve a: http://127.0.0.1:8000/docs

2. Verás una interfaz visual de tus endpoints.

3. Busca la barra POST /add-user, dale clic y luego al botón "Try it out".

4. Pega este JSON en el cuerpo y dale a Execute:
    {
        "name": "Ana Perez",
        "email": "ana@example.com"
    }

5. Repite con otro usuario para tener variedad:
    {
        "name": "Carlos Gomez",
        "email": "carlos@tech.com"
    }

## Paso 3. Frontend

1. Abre una NUEVA terminal y navega al frontend:
    cd mini-app-fullstack/frontend

2. Instala las dependencias de Node:
    npm install

3. Levanta el servidor de desarrollo:
    npm run dev

## Paso 4. Prueba Final de Integración

1. Abre el link que te dio la terminal del frontend (ej. http://localhost:5173) en tu navegador.

2. Verificación de Carga: Deberías ver brevemente el mensaje "Cargando usuarios...".

3. Verificación de Datos: Deberían aparecer las tarjetas de "Ana Perez" y "Carlos Gomez" que creaste en el paso 2.

4. Prueba de Filtro: Escribe "Ana" en el input. La tarjeta de Carlos debería desaparecer instantáneamente.

5. Prueba de Error (Opcional): Si quieres ver el mensaje de error, ve a la Terminal 1 y presiona Ctrl + C para matar el backend. Luego recarga la página del frontend. Deberías ver el mensaje de error en rojo.