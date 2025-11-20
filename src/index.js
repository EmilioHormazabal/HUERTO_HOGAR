import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; 
// Si tienes estilos globales en public/assets/css, no los importes aquí, 
// ya están en el index.html. Solo importa App.

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);