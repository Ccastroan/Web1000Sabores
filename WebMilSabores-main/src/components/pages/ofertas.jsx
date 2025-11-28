import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { getProductos } from '../../services/productoService';

const Ofertas = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const productosFirebase = await getProductos();
        // Filtrar productos que tienen precio de oferta (descuento aplicado)
        const productosConOferta = productosFirebase.filter(producto => producto.precioOferta);
        // Limitar stock a 10 unidades para productos en oferta
        const productosConStockLimitado = productosConOferta.map(producto => ({
          ...producto,
          stock: Math.min(producto.stock || 10, 10) // Limitar a 10 si no hay stock definido o si es mayor
        }));
        setProductos(productosConStockLimitado);
      } catch (error) {
        console.error("Error al cargar productos en oferta:", error);
        setProductos([]);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  if (cargando) {
    return (
      <main className="py-5 bg-crema">
        <div className="container">
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
            <div className="spinner-border text-rosa" role="status">
              <span className="visually-hidden">Cargando ofertas...</span>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold">🔥 Ofertas Especiales 🔥</h1>
          <p className="lead">Descuentos imperdibles en nuestros productos seleccionados</p>
        </div>
        
        {/* Banner destacado de ofertas */}
        <div className="alert alert-warning border-orange bg-orange-light mb-5" role="alert" style={{ backgroundColor: '#fff3cd', borderColor: '#ffeaa7' }}>
          <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
            <h4 className="mb-0 text-warning-emphasis"><i className="bi bi-bag-heart-fill me-2"></i>¡HASTA 20% OFF!</h4>
            <p className="mb-0">Descuentos especiales en productos seleccionados</p>
            <span className="badge bg-danger fs-6">VÁLIDO POR TIEMPO LIMITADO</span>
          </div>
        </div>
        
        {/* Lista de productos en oferta */}
        <section className="my-4">
          <h3 className="mb-4">Productos en Oferta</h3>
          {productos.length > 0 ? (
            <div className="row g-4" id="ofertas-list">
              {productos.map(producto => (
                <div key={producto.id} className="col-md-4">
                  <div className="card h-100 offer-card border border-orange shadow-sm">
                    <div className="position-relative">
                      <img 
                        src={producto.imagen} 
                        alt={producto.nombre} 
                        className="card-img-top" 
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x200/e0c6a8/5D4037?text=Producto';
                        }}
                        style={{objectFit: 'cover', height: '200px'}}
                      />
                      <span className="position-absolute top-0 start-0 m-2 badge bg-danger bg-opacity-90 fs-6" style={{backgroundColor: '#e74c3c'}}>OFERTA</span>
                      <span className="position-absolute top-0 end-0 m-2 badge bg-success fs-6" style={{backgroundColor: '#27ae60'}}>
                        -{Math.round(((producto.precio - producto.precioOferta) / producto.precio) * 100)}%
                      </span>
                    </div>
                    <div className="card-body d-flex flex-column position-relative bg-white">
                      <h5 className="card-title">{producto.nombre}</h5>
                      <p className="card-text flex-grow-1">{producto.descripcion}</p>
                      
                      {/* Mostrar precio original tachado y precio de oferta */}
                      <div className="mb-2">
                        <p className="card-text text-decoration-line-through text-muted">${producto.precio.toLocaleString('es-CL')}</p>
                        <p className="card-text fw-bold fs-4 text-orange" style={{color: '#e67e22', fontSize: '1.5rem'}}>
                          ${producto.precioOferta.toLocaleString('es-CL')} <span className="fs-6 text-muted">CLP</span>
                        </p>
                      </div>
                      
                      <div className="mt-auto d-flex gap-2">
                        <Link 
                          to={`/productos/${producto.id}`}
                          className="btn btn-outline-dark btn-sm rounded-pill flex-fill"
                        >
                          Ver detalle
                        </Link>
                        <button 
                          className="btn btn-orange btn-sm rounded-pill flex-fill"
                          onClick={() => addToCart({id: producto.id, name: producto.nombre, price: producto.precioOferta, img: producto.imagen, cantidad: 1})}
                        >
                          Añadir
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <h4 className="text-muted">No hay productos en oferta en este momento</h4>
              <p className="text-muted">Vuelve pronto para ver nuevas ofertas</p>
              <Link to="/productos" className="btn btn-rosa">Ver todos los productos</Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Ofertas;