import React from 'react';

const Blog2 = () => {
  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="row align-items-center g-4">
          <h2 className="fw-bold mb-3" style={{fontFamily: "'Pacifico', cursive", color: "#5D4037"}}>
            Un Dulce Hito: Recordando el Récord Guinness de 1995
          </h2>
          <p className="text-muted">Por Equipo Mil Sabores • 8 Abr 2025</p>
          
          <div className="col-12 col-md-6">
            <img 
              src="/assets/img/blog2.png" 
              alt="Pastelería 1000 Sabores" 
              width="400"
              className="img-fluid blog-hero rounded shadow"
            />
          </div>

          <div className="col-12 col-md-6">
            <div className="article-body">
              <p>
                Hay momentos que quedan grabados a fuego en la memoria de una empresa, y para nosotros en Pastelería 1000 Sabores, uno de los más preciados es, sin duda, el de 1995. Ese año, tuvimos el honor de ser parte de un hito histórico que unió a toda la comunidad: <strong>la creación de la torta más grande del mundo</strong>, un Récord Guinness que aún hoy permanece en la memoria de muchos chilenos.
              </p>
              <p>
                La magnitud del proyecto era monumental. No se trataba solo de hornear, sino de coordinar un <strong>esfuerzo colectivo que involucró a cientos de pasteleros, ayudantes y voluntarios</strong> de todo el país. Cada uno aportó su talento y su pasión, trabajando día y noche en un ambiente de camaradería y entusiasmo contagioso. Fue una verdadera sinfonía de ingredientes, creatividad y trabajo en equipo.
              </p>
              <p>
                Ese récord no fue solo un logro logístico; <strong>marcó un antes y un después en la historia de la repostería en Chile</strong>. Demostró que, con colaboración y un sueño compartido, no hay límites para lo que podemos alcanzar. Ese espíritu de comunidad, excelencia y audacia es el que intentamos infundir en cada torta y postre que sale de nuestros hornos hoy en día.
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

export default Blog2;