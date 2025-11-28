import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { getProductoById } from '../../services/productoService';

const ProductoDetalle = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [cantidad, setCantidad] = useState(1);
  
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarProducto = async () => {
      try {
        const productoFirebase = await getProductoById(id);
        setProducto(productoFirebase);
      } catch (error) {
        console.error("Error al cargar producto:", error);
        setProducto(null);
      } finally {
        setCargando(false);
      }
    };

    cargarProducto();
  }, [id]);

  if (cargando) {
    return (
      <main className="py-5 bg-crema">
        <div className="container">
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
            <div className="spinner-border text-rosa" role="status">
              <span className="visually-hidden">Cargando producto...</span>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!producto) {
    return (
      <main className="py-5 bg-crema">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="card p-4">
                <h3>Producto no encontrado</h3>
                <p>Lo sentimos, el producto que estás buscando no existe.</p>
                <a href="/productos" className="btn btn-rosa">Volver a productos</a>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    // Usar precio de oferta si existe, de lo contrario el precio normal
    const precioFinal = producto.precioOferta || producto.precio;
    addToCart({ 
      id: producto.id, 
      name: producto.nombre, 
      price: precioFinal, 
      precioOriginal: producto.precio, 
      precioOferta: producto.precioOferta,
      img: producto.imagen, 
      cantidad: cantidad 
    });
    alert(`Añadiste ${cantidad} unidad(es) de ${producto.nombre} ✅`);
  };

  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="row" id="detalle-producto">
          <div className="col-md-6">
            <img 
              src={producto.imagen} 
              alt={producto.nombre}
              className="img-fluid w-75 mx-auto d-block rounded shadow"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x300/e0c6a8/5D4037?text=Producto';
              }}
            />
          </div>
          <div className="col-md-6">
            <div className="d-flex justify-content-between align-items-start">
              <h2>{producto.nombre}</h2>
              {producto.precioOferta && (
                <span className="badge bg-danger">OFERTA</span>
              )}
            </div>
            
            {/* Mostrar precio con oferta si aplica */}
            {producto.precioOferta ? (
              <div>
                <p className="fw-bold fs-3" style={{color: '#e74c3c'}}>${producto.precioOferta.toLocaleString('es-CL')}</p>
                <p className="text-decoration-line-through text-muted">${producto.precio.toLocaleString('es-CL')}</p>
              </div>
            ) : (
              <p className="fw-bold fs-4">${producto.precio.toLocaleString('es-CL')}</p>
            )}
            
            <p>{producto.descripcion}</p>
            
            {producto.forma && <p><strong>Forma:</strong> {producto.forma}</p>}
            {producto.tamano && <p><strong>Tamaño:</strong> {producto.tamano}</p>}
            
            <label className="form-label">Cantidad</label>
            <input 
              type="number" 
              id="cantidad" 
              value={cantidad} 
              min="1" 
              className="form-control w-25 mb-3"
              onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
            />

            <button 
              className="btn btn-rosa" 
              onClick={() => {
                // Usar precio de oferta si existe, de lo contrario el precio normal
                const precioFinal = producto.precioOferta || producto.precio;
                addToCart({ 
                  id: producto.id, 
                  name: producto.nombre, 
                  price: precioFinal, 
                  img: producto.imagen, 
                  cantidad: cantidad 
                });
                alert(`Añadiste ${cantidad} unidad(es) de ${producto.nombre} ✅`);
              }}
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductoDetalle;