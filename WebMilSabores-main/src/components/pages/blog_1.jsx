import React from 'react';

const Blog1 = () => {
  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="row align-items-center g-4">
          <h2 className="fw-bold mb-3" style={{fontFamily: "'Pacifico', cursive", color: "#5D4037"}}>
            Pastelería 1000 Sabores: ¡Celebrando 50 Años de Tradición y Dulzura!
          </h2>
          <p className="text-muted">Por Equipo Mil Sabores • 12 Sep 2025</p>
          
          <div className="col-12 col-md-6">
            <img 
              src="/assets/img/blog1.png" 
              alt="Pastelería 1000 Sabores" 
              width="400"
              className="img-fluid blog-hero rounded shadow"
            />
          </div>

          <div className="col-12 col-md-6">
            <div className="article-body">
              <p>
                Este año, en <strong>Pastelería 1000 Sabores</strong>, no solo celebramos un aniversario más, sino que
                marcamos un hito extraordinario: ¡medio siglo de tradición y dulzura! Desde nuestros humildes inicios
                en un pequeño local, hemos crecido de la mano de cada uno de ustedes, convirtiéndonos en un pilar en
                las celebraciones más importantes de las familias chilenas.
              </p>

              <div className="callout my-3 p-3" style={{backgroundColor: '#FFF5E1', borderLeft: '4px solid #FFC0CB', color: '#5D4037'}}>
                Nuestra historia es un testimonio de <strong>esfuerzo, creatividad</strong> y, sobre todo, un profundo
                amor por la repostería. Hemos visto generaciones crecer, festejando cumpleaños, matrimonios, bautizos y
                logros con nuestras tortas y postres. Cada receta ha sido perfeccionada con el tiempo, cada ingrediente
                seleccionado con esmero y cada dulce preparado con la pasión que nos caracteriza.
              </div>

              <p>
                A lo largo de estos 50 años, hemos sido testigos de la evolución de los gustos, y nos hemos adaptado,
                <strong>innovando en sabores y texturas</strong>, pero siempre manteniendo inquebrantable nuestro
                compromiso con la <strong>calidad artesanal</strong> que nos define…
              </p>

              <a href="/blogs" className="btn btn-rosa mt-3">
                <i className="bi bi-arrow-left me-1"></i> Volver al Blog
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Blog1;