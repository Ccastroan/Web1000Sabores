import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from '../../contexts/CartContext';
import { getFeaturedProducts } from '../../services/productService';

const Home = () => {
    const { addToCart } = useCart();
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const loadFeaturedProducts = async () => {
            try {
                setLoading(true);
                const products = await getFeaturedProducts();
                setFeaturedProducts(products);
            } catch (error) {
                console.error('Error al cargar productos destacados:', error);
            } finally {
                setLoading(false);
            }
        };
        
        loadFeaturedProducts();
    }, []);
    
    return (
        <main>
            <div className="top-bar">
                <div className="container d-flex justify-content-end align-items-center gap-3 py-1">
                    <Link to="/login" className="link-sesion d-inline-flex align-items-center gap-1">
                        <i className="bi bi-person"></i>
                        <span className="d-none d-sm-inline">Iniciar sesión</span>
                    </Link>
                    <Link to="/registro" className="link-registro d-inline-flex align-items-center gap-1">
                        <i className="bi bi-box-arrow-in-right"></i>
                        <span className="d-none d-sm-inline">Registrarse</span>
                    </Link>
                </div>
            </div>

            <section className="about-section py-5">
                <div className="container">
                    <div className="row align-items-center g-4">
                        {/* Columna izquierda: imagen */}
                        <div className="col-lg-6 text-center">
                            <img 
                                src="/assets/img/pasteleria.png"
                                alt="Pastelería Mil Sabores"
                                className="img-fluid rounded shadow"
                                style={{maxWidth: '320px'}}
                            />
                        </div>

                        {/* Columna derecha: texto/CTA */}
                        <div className="col-lg-6">
                            <div className="hero-ticket hero-sm">
                                <h1 className="hero-title">Tienda Online</h1>
                                <p className="hero-lead mt-3">
                                    Saborea la dulzura con Pastelería 1000 Sabores. Hecho con pasión,
                                    dedicación y mucho cariño. 💕
                                </p>

                                <div className="d-flex flex-wrap gap-2 mt-4">
                                    <Link to="/productos" className="btn btn-rosa rounded-pill px-4 py-2">Ver catálogo</Link>
                                    <Link to="#" className="btn btn-outline-choco rounded-pill px-4 py-2">Personaliza tu torta</Link>
                                </div>

                                <div className="chips mt-4">
                                    <span className="chip">Artesanal</span>
                                    <span className="chip">Envíos 24 h</span>
                                    <span className="chip">Pago seguro</span>
                                    <span className="chip">Sin azúcar</span>
                                    <span className="chip">Sin gluten</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container my-5">
                <h3 className="mb-4 text-center">✨ Productos Destacados ✨</h3>
                {loading ? (
                    <div className="text-center">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Cargando...</span>
                        </div>
                    </div>
                ) : (
                    <div className="row g-3" id="destacados-list">
                        {/* Productos destacados obtenidos de Firebase */}
                        {featuredProducts.slice(0, 6).map(producto => (
                          <div key={producto.id} className="col-md-4">
                            <div className="card">
                                <img 
                                  src={producto.imagen} 
                                  className="card-img-top" 
                                  alt={producto.nombre} 
                                  onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/300x200/e0c6a8/5D4037?text=Producto';
                                  }}
                                />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{producto.nombre}</h5>
                                    <p className="card-text">{producto.descripcion}</p>
                                    <p className="card-text fw-bold">${producto.precio?.toLocaleString('es-CL')}</p>
                                    <div className="mt-auto d-flex gap-2">
                                      <button 
                                        className="btn btn-outline-dark btn-sm rounded-pill flex-fill"
                                        onClick={() => {
                                          // Redirigir al catálogo de productos en lugar de a un ID específico
                                          window.location.href = '/productos';
                                        }}
                                      >
                                        Ver detalle
                                      </button>
                                      <button 
                                        className="btn btn-rosa btn-sm rounded-pill flex-fill"
                                        onClick={() => addToCart({id: producto.id, name: producto.nombre, price: producto.precio, img: producto.imagen, cantidad: 1})}
                                      >
                                        Añadir
                                      </button>
                                    </div>
                                </div>
                            </div>
                          </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
};
export default Home;