import React from 'react';

const Nosotros = () => {
  return (
    <main className="py-5 bg-crema">
      <section className="container my-5 nosotros-section">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <h2 className="titulo-nosotros mb-4 text-center">Sobre Nosotros</h2>

            <div id="carouselExampleSlidesOnly" className="carousel slide shadow rounded" data-bs-ride="carousel" data-bs-interval="3000">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src="/assets/img/nosotros1.jpg" className="d-block w-100 carrusel-nosotros" alt="..." />
                </div>
                <div className="carousel-item">
                  <img src="/assets/img/nosotros2.jpg" className="d-block w-100 carrusel-nosotros" alt="..." />
                </div>
                <div className="carousel-item">
                  <img src="/assets/img/nosotros3.jpg" className="d-block w-100 carrusel-nosotros" alt="..." />
                </div>
              </div>
            </div>
          </div>
          
          {/* Misión y Visión */}
          <div className="col-md-6">
            <div className="mision-vision">
              <div className="card mb-3 shadow-sm border-0 bg-light">
                <div className="card-body">
                  <h5 className="card-title text-pacifico text-center">Nuestra Misión</h5>
                  <p className="card-text">
                    Ofrecer una experiencia dulce y memorable a nuestros clientes, proporcionando tortas y productos de repostería de alta calidad para todas las ocasiones, mientras celebramos nuestras raíces históricas y fomentamos la creatividad en la repostería.
                  </p>
                </div>
              </div>
              <div className="card shadow-sm border-0 bg-light">
                <div className="card-body">
                  <h5 className="card-title text-pacifico text-center">Nuestra Visión</h5>
                  <p className="card-text">
                    Convertirnos en la tienda online líder de productos de repostería en Chile, conocida por nuestra innovación, calidad y el impacto positivo en la comunidad, especialmente en la formación de nuevos talentos en gastronomía.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Nosotros;