import React, { useState, useEffect, useContext } from 'react';
import { useCart } from '../../contexts/CartContext';
import { UserContext } from '../../contexts/UserContexts';
import { useNavigate } from 'react-router-dom';
import { getProductos } from '../../services/productoService';

const Carrito = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [descuento, setDescuento] = useState(0);
  const [total, setTotal] = useState(0);
  const [codigo, setCodigo] = useState('');
  const [msgCupon, setMsgCupon] = useState('');
  const [productosStock, setProductosStock] = useState({});

  useEffect(() => {
    // Calcular el total sin descuento
    const subtotal = getCartTotal();
    // Aplicar descuento al total
    setTotal(subtotal - descuento);
    
    // Cargar el stock de los productos
    cargarStockProductos();
  }, [cart, descuento, getCartTotal]);

  const cargarStockProductos = async () => {
    if (cart.length > 0) {
      try {
        const productosFirebase = await getProductos();
        const stockData = {};
        productosFirebase.forEach(producto => {
          // Si el producto está en oferta (tiene precioOferta o campo 'oferta' verdadero), asignar 10 unidades
          // De lo contrario, asignar 20 unidades
          if (producto.precioOferta || producto.oferta || (producto.precioOriginal && producto.precioOriginal !== producto.precio)) {
            stockData[producto.id] = 10; // Stock reducido para productos en oferta
          } else {
            stockData[producto.id] = 20; // Stock normal para productos sin oferta
          }
        });
        setProductosStock(stockData);
      } catch (error) {
        console.error("Error al cargar stock de productos:", error);
      }
    }
  };

  const aplicarCupon = () => {
    // Calcular subtotal solo para productos que no están en oferta
    const subtotalSinOferta = cart.reduce((total, item) => {
      // Si el producto tiene precioOferta y precioOriginal, significa que está en oferta
      if (item.precioOferta && item.precioOriginal && item.precioOriginal !== item.precioOferta) {
        return total; // No sumar este producto al subtotal que puede recibir descuento
      } else {
        return total + (item.precio * item.cantidad); // Sumar productos que no están en oferta
      }
    }, 0);
    
    if (codigo.toUpperCase() === 'SWEET10') {
      const descuentoAplicado = subtotalSinOferta * 0.1; // Aplicar descuento solo al subtotal sin productos en oferta
      setDescuento(descuentoAplicado);
      setTotal(getCartTotal() - descuentoAplicado); // El total general es el subtotal total - descuento aplicado
      setMsgCupon('¡Cupón aplicado exitosamente! (Se aplicó solo a productos sin oferta)');
    } else {
      setMsgCupon('Cupón inválido');
    }
  };

  const pagar = () => {
    if (cart.length === 0) {
      alert('El carrito está vacío. Agrega productos antes de pagar.');
      return;
    }
    
    // Verificar disponibilidad de stock antes de pagar
    const productosNoDisponibles = cart.filter(item => {
      const stockDisponible = productosStock[item.id] || 0;
      return item.cantidad > stockDisponible;
    });
    
    if (productosNoDisponibles.length > 0) {
      let mensaje = "No hay suficiente stock para los siguientes productos:\n";
      productosNoDisponibles.forEach(item => {
        const stockDisponible = productosStock[item.id] || 0;
        mensaje += `- ${item.nombre}: ${item.cantidad} solicitados, ${stockDisponible} disponibles\n`;
      });
      alert(mensaje);
      return;
    }
    
    if (!user) {
      // Si no hay usuario autenticado, preguntar si quiere iniciar sesión o registrarse
      const respuesta = window.confirm('Necesitas estar registrado para realizar la compra. ¿Deseas iniciar sesión o registrarte?');
      if (respuesta) {
        navigate('/login'); // Redirigir a la página de login
      }
      return;
    }
    
    alert('Proceso de pago iniciado');
  };

  const handleRemoveItem = (id) => {
    removeFromCart(id);
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    const stockDisponible = productosStock[id] || 0;
    if (newQuantity > 0 && newQuantity <= stockDisponible) {
      updateQuantity(id, newQuantity);
    } else if (newQuantity > stockDisponible) {
      alert(`No hay suficiente stock. Solo hay ${stockDisponible} unidades disponibles.`);
      updateQuantity(id, stockDisponible);
    } else if (newQuantity <= 0) {
      // Solo actualizar la cantidad a 1 si el usuario intenta poner 0 o menos
      updateQuantity(id, 1);
    }
  };

  return (
    <main className="py-5 bg-crema">
      <div className="container mt-4">
        <div className="row g-4">
          {/* IZQUIERDA: lista */}
          <div className="col-lg-8">
            <h1 className="h4 mb-3">Mi carrito de compras</h1>
            <div id="lista-carrito" className="vstack gap-3">
              {cart.map(item => {
                const stockDisponible = productosStock[item.id] || 0;
                const tieneStock = stockDisponible >= item.cantidad;
                return (
                  <div key={item.id} className={`card ${!tieneStock ? 'border-danger' : ''}`}>
                    <div className="row g-0">
                      <div className="col-md-3">
                        <img 
                          src={item.imagen} 
                          alt={item.nombre} 
                          className="img-fluid rounded-start"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/150/e0c6a8/5D4037?text=Prod';
                          }}
                        />
                      </div>
                      <div className="col-md-9">
                        <div className="card-body">
                          <div className="d-flex justify-content-between">
                            <h5 className="card-title">{item.nombre}</h5>
                            <button 
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleRemoveItem(item.id)}
                            >
                              <i className="bi bi-trash"></i> Eliminar
                            </button>
                          </div>
                          <div className="d-flex flex-column">
                            <div className="d-flex align-items-center mb-2">
                              <label className="me-2">Cantidad:</label>
                              <input
                                type="number"
                                min="1"
                                max={stockDisponible}
                                value={item.cantidad}
                                onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}
                                className="form-control w-25 me-2"
                              />
                              <div className="text-end flex-grow-1">
                                {item.precioOferta && item.precioOriginal && item.precioOriginal !== item.precioOferta ? (
                                  <div>
                                    <span className="text-decoration-line-through text-muted small">${(item.precioOriginal * item.cantidad).toLocaleString('es-CL')}</span>
                                    <div className="fw-bold text-orange" style={{fontSize: '1.2rem'}}>${(item.precio * item.cantidad).toLocaleString('es-CL')}</div>
                                  </div>
                                ) : (
                                  <span className="fw-bold">${(item.precio * item.cantidad).toLocaleString('es-CL')}</span>
                                )}
                              </div>
                            </div>
                            <div className={`small ${tieneStock ? 'text-success' : 'text-danger'}`}>
                              Stock disponible: {stockDisponible} {tieneStock ? 'unidades' : 'unidades - Insuficiente'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* DERECHA: resumen */}
          <div className="col-lg-4">
            <div className="card shadow-sm rounded-4" style={{top: '80px', position: 'sticky'}}>
              <div className="card-body">
                <h2 className="h5 mb-3">Resumen</h2>

                <div className="d-flex justify-content-between mb-1">
                  <span>Subtotal</span><strong id="subtotal">${getCartTotal().toLocaleString('es-CL')}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Descuento</span><strong id="descuento">- ${descuento.toLocaleString('es-CL')}</strong>
                </div>
                <hr className="my-2" />
                <div className="d-flex justify-content-between mb-3">
                  <span>Total</span><strong id="total">${total.toLocaleString('es-CL')}</strong>
                </div>

                <label className="form-label small">Código de descuento</label>
                <div className="input-group input-cupon mb-2">
                  <input 
                    id="codigo" 
                    className="form-control" 
                    placeholder="Ej: SWEET10"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                  />
                  <button 
                    id="aplicar" 
                    className="btn btn-rosa rounded-pill px-3"
                    onClick={aplicarCupon}
                  >
                    Aplicar
                  </button>
                </div>
                <div id="msg-cupon" className="form-text">{msgCupon}</div>

                <button 
                  id="pagar" 
                  className="btn btn-rosa w-100 mt-3"
                  onClick={pagar}
                >
                  Pagar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Carrito;