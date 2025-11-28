import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItemIndex = state.findIndex(item => item.id === action.payload.id);
      if (existingItemIndex >= 0) {
        const updatedState = [...state];
        updatedState[existingItemIndex].cantidad += action.payload.cantidad || 1;
        return updatedState;
      } else {
        return [...state, { ...action.payload, cantidad: action.payload.cantidad || 1 }];
      }
    case 'REMOVE_FROM_CART':
      return state.filter(item => item.id !== action.payload);
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, cantidad: action.payload.cantidad }
          : item
      );
    case 'SET_CART':
      return action.payload;
    case 'UPDATE_STOCK':
      // Actualizar el stock en los items del carrito
      return state.map(item => 
        action.payload[item.id] 
          ? { ...item, stock: action.payload[item.id] } 
          : item
      );
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    const savedCart = localStorage.getItem('carrito');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Guardar carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(cart));
  }, [cart]);

  // Función para agregar al carrito
  const addToCart = (item) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        id: item.id,
        nombre: item.name || item.nombre,
        precio: item.price || item.precio,
        precioOriginal: item.precioOriginal || (item.precioOferta ? item.precio : null), // Capturar precio original si está en oferta
        precioOferta: item.precioOferta || null,
        imagen: item.img || item.imagen,
        cantidad: item.cantidad || 1
      }
    });
  };

  // Función para eliminar del carrito
  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  // Función para actualizar cantidad
  const updateQuantity = (id, cantidad) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, cantidad } });
  };

  // Función para actualizar stock de productos en el carrito
  const updateStock = (stockData) => {
    dispatch({ type: 'UPDATE_STOCK', payload: stockData });
  };

  // Función para obtener total de items en carrito
  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.cantidad, 0);
  };

  // Función para obtener total del carrito
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateStock,
      getCartItemCount,
      getCartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};