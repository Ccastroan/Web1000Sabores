import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { getProductos } from '../../services/productoService';

const Productos = () => {
  const [forma, setForma] = useState('');
  const [tam, setTam] = useState('');
  const { addToCart } = useCart();
  
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const productosFirebase = await getProductos();
        // Filtrar productos para excluir los que tienen precio de oferta
        const productosNormales = productosFirebase.filter(producto => !producto.precioOferta);
        setProductos(productosNormales);
      } catch (error) {
        console.error("Error al cargar productos:", error);
        // Si hay error, podríamos cargar datos alternativos o mostrar mensaje
        setProductos([]); // O cargar datos alternativos si es necesario
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const aplicarFiltros = () => {
    // Aquí iría la lógica para aplicar los filtros
    console.log('Forma:', forma, 'Tamaño:', tam);
  };
  
  const quitarFiltros = () => {
    setForma('');
    setTam('');
  };

  if (cargando) {
    return (
      <main className="py-5 bg-crema">
        <div className="container">
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
            <div className="spinner-border text-rosa" role="status">
              <span className="visually-hidden">Cargando productos...</span>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-5 bg-crema">
      <div className="container">
        {/* Filtros */}
        <div className="my-4">
          <h5 className="mb-3">Filtrar Tortas</h5>
          <div className="dropdown">
            <button 
              className="btn btn-rosa dropdown-toggle" 
              type="button" 
              id="dropdownFiltro" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              <i className="bi bi-funnel me-1"></i> Filtrar
            </button>
            <div className="dropdown-menu p-3" aria-labelledby="dropdownFiltro" style={{minWidth: '250px'}}>
              <form id="form-filtros">
                <div className="mb-2">
                  <strong>Forma:</strong><br />
                  <label className="me-2">
                    <input 
                      type="radio" 
                      name="forma" 
                      value="cuadrada" 
                      checked={forma === 'cuadrada'}
                      onChange={() => setForma('cuadrada')}
                    /> Cuadrada
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="forma" 
                      value="circular" 
                      checked={forma === 'circular'}
                      onChange={() => setForma('circular')}
                    /> Circular
                  </label>
                </div>
                <div className="mb-2">
                  <strong>Tamaño:</strong><br />
                  <label className="me-2">
                    <input 
                      type="radio" 
                      name="tam" 
                      value="pequeña" 
                      checked={tam === 'pequeña'}
                      onChange={() => setTam('pequeña')}
                    /> Pequeña
                  </label>
                  <label className="me-2">
                    <input 
                      type="radio" 
                      name="tam" 
                      value="mediana" 
                      checked={tam === 'mediana'}
                      onChange={() => setTam('mediana')}
                    /> Mediana
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="tam" 
                      value="grande" 
                      checked={tam === 'grande'}
                      onChange={() => setTam('grande')}
                    /> Grande
                  </label>
                </div>
                <div className="d-flex gap-2">
                  <button 
                    type="button" 
                    className="btn btn-rosa btn-sm flex-fill"
                    onClick={aplicarFiltros}
                  >
                    Aplicar
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-sm flex-fill"
                    onClick={quitarFiltros}
                  >
                    Quitar filtros
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        
        {/* Lista de productos */}
        <section className="my-4">
          <h3 className="mb-3">Nuestros productos</h3>
          <div className="row g-3" id="product-list">
            {productos.map(producto => (
              <div key={producto.id} className="col-md-4">
                <div className="card h-100">
                  <img 
                    src={producto.imagen} 
                    alt={producto.nombre} 
                    className="card-img-top" 
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200/e0c6a8/5D4037?text=Producto';
                    }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{producto.nombre}</h5>
                    <p className="card-text">{producto.descripcion}</p>
                    
                    {/* Mostrar precio normal */}
                    <p className="card-text fw-bold">${producto.precio.toLocaleString('es-CL')}</p>
                    
                    <div className="mt-auto d-flex gap-2">
                      <Link 
                        to={`/productos/${producto.id}`}
                        className="btn btn-outline-dark btn-sm rounded-pill flex-fill"
                      >
                        Ver detalle
                      </Link>
                      <button 
                        className="btn btn-rosa btn-sm rounded-pill flex-fill"
                        onClick={() => {
                          // Usar precio normal
                          const precioFinal = producto.precio;
                          addToCart({
                            id: producto.id, 
                            name: producto.nombre, 
                            price: precioFinal, 
                            img: producto.imagen, 
                            cantidad: 1
                          })
                        }}
                      >
                        Añadir
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Productos;