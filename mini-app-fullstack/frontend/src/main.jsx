import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Importamos los estilos globales aquí para asegurar que carguen al inicio
import './App.css' 

// Seleccionamos el div con id 'root' que vive en tu index.html
const rootElement = document.getElementById('root');

// React 18: Usamos createRoot en lugar del antiguo ReactDOM.render
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)