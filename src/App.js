import React from 'react';
import './App.css';
import RouterConfig from './routes/RouterConfig';
import { UserProvider } from './contexts/UserContext';
// 1. Importamos el proveedor del carrito
import { CartProvider } from './contexts/CartContext'; 

function App() {
  return (
      <UserProvider>
          {/* 2. Envolvemos toda la navegación con el CartProvider */}
          <CartProvider>
              <RouterConfig />
          </CartProvider>
      </UserProvider>
  );
}

export default App;