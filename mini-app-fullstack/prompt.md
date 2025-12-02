# Proyecto Mini FullStack

## 1. Prompts usados

### Primer Prompt
Eres un desarrollador full stack senior y arquitector de software. Tu objetivo es ayudarme a desarrollar una mini aplicacion full stack dividida en backend y frontend. Los requerimientos son: 
Requerimientos Tecnicos Backend -  Fase 2:
1. Tecnología: Python con FastAPI
2. Persistencia: Usa SQLite, un archivo json o diccionario de memoria (según sea mas limpio y rápido)
3. Endpoints requeridos:
	* POST /add-user: Recibe json { "name": "Ana", "email": "ana@mail.com" }. Debe validar formato del email, no duplicados, y que no haya campos vacíos.
	* GET /users: Devuelve todos los usuarios guardados.
	* GET /user/{email}: Devuelve un usuario filtrado por email.

Requerimientos Tecnicos Frontend - Fase 3:
1. Tecnología: React
2. Funcionalidad: 
	* Consumir backend creado anteriormente.
	* Listar usuarios en tarjetas (cards)
	* Input para filtrar usuarios por nombre en tiempo real
	* Manejar estados de "Cargando..." y "Error"
	* Estilos CSS limpios y minimalistas (bonus CSS Grid/Flexbox)

Entregables:
1. Estructura de las carpetas: Muestra como organizar el proyector.
2. Codigo Backend: Codigo completo, modular y comentado. Incluye manejo de errores (try/catch) y códigos de estado de HTTP correctos.
3. Codigo Frontend: Codigo completo para UI.
4. Considera un archivo prompt.md que hare mas tarde.

NOTA: El código debe ser limpio, las variables deben contener nombres claros y descriptivos, y la solución deb priorizar la legibilidad sobre la complejidad.

### Segundo Prompt
Con la estructura lista y todos los scripts listos, ahora dame el flujo para poder probar el proyecto.

### Tercer Prompt
Tengo un inconveniente con la instalacion del frontend, ya que me dio el siguiente error, analizalo y dime como solucionarlo: C:\Users\kev_a\OneDrive - Instituto Politecnico Nacional\Documents\PruebaGCG\mini-app-fullstack\frontend>npm install
npm error code EJSONPARSE
npm error path C:\Users\kev_a\OneDrive - Instituto Politecnico Nacional\Documents\PruebaGCG\mini-app-fullstack\frontend/package.json
npm error JSON.parse Unexpected end of JSON input while parsing empty string
npm error JSON.parse Failed to parse JSON data.
npm error JSON.parse Note: package.json must be actual JSON, not just JavaScript.
npm error A complete log of this run can be found in: C:\Users\kev_a\AppData\Local\npm-cache\_logs\2025-12-02T22_41_18_190Z-debug-0.log

## 2. Correcciones aplicadas

* Se dio este mensaje a Gemini: "Omitiste el script main.jsx que habias considerado en la estructura del proyecto." Con el primer prompt al dar la respuesta se omitio el script de main.jsx que se habia considerado en la estructura que la IA dio.
* Se dio un error al inicializar la parte del frontend y se le dio un mensaje a Gemini: "Tengo un inconveniente con la instalacion del frontend, ya que me dio el siguiente error, analizalo y dime como solucionarlo: C:\Users\kev_a\OneDrive - Instituto Politecnico Nacional\Documents\PruebaGCG\mini-app-fullstack\frontend>npm install
npm error code EJSONPARSE
npm error path C:\Users\kev_a\OneDrive - Instituto Politecnico Nacional\Documents\PruebaGCG\mini-app-fullstack\frontend/package.json
npm error JSON.parse Unexpected end of JSON input while parsing empty string
npm error JSON.parse Failed to parse JSON data.
npm error JSON.parse Note: package.json must be actual JSON, not just JavaScript.
npm error A complete log of this run can be found in: C:\Users\kev_a\AppData\Local\npm-cache\_logs\2025-12-02T22_41_18_190Z-debug-0.log" Con esto Gemini dio el contenido del script de package.json y aparte dos scripts más de nombre index.html y vite.config.js para poder correr todo el proyecto.

## 3. Explicación Técnica
1. Backend: Python + FastAPI
Elegi este stack por estas razones principales
    * Validación de Datos con Pydantic: La prueba pide validacion de emails, campos vacios y duplicados. FastAPI utiliza Pydantic de forma nativa lo cual permite definir esquemas estrictos.
    * Alineacion con IA: Python es el lenguaje de programación con el que estoy más familiarizado y si la IA comete algun error es más sencillo para mi poder validar y corregir el codigo.
2. Frontend: React
Principalmente la elección de React se debe a la necesidad de una interfaz modular y reactiva. Por el manejo de estados, para la componentización de listar los usuarios en tarjetas y por el ecosistema que permite integrar facilmente bibliotecas como CSS o manejar DOM.