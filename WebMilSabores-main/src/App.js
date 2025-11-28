import './App.css';
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import { UserProvider } from "./contexts/UserContexts";
import RouterConfig from "./routes/RouterConfig";

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <Router>
          <RouterConfig />
        </Router>
      </CartProvider>
    </UserProvider>
  );
}

export default App;
