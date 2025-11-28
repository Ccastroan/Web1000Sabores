import React from 'react';

const Blogs = () => {
  return (
    <main className="py-5 bg-crema">
      <section className="container my-5 text-center">
        <h2 className="blog-title" style={{fontFamily: "'Pacifico', cursive", color: "#5D4037"}}>
          Nuestro Blog Dulce
        </h2>
        <p className="blog-subtitle">Recetas, historias y tips de pastelería para endulzar tu día.</p>
      </section>
      
      <div className="container pb-5">
        <div className="row g-4">
          {/* Post 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <article className="card blog-card h-100">
              <img src="/assets/img/blog1.png" alt="Post 1" className="blog-thumb img-fluid" />
              <div className="card-body d-flex flex-column">
                <div className="d-flex gap-2 mb-2">
                  <span className="badge badge-topic" style={{backgroundColor: '#FFC0CB', color: '#5D4037'}}>Recetas</span>
                  <small className="text-muted">12 Sep 2025</small>
                </div>
                <h5 className="card-title">50 Años de Dulzura</h5>
                <p className="card-text text-secondary">Celebramos nuestro 50 aniversario compartiendo la historia que nos convirtió en un referente de la repostería chilena</p>
                <a href="/blog/1" className="btn btn-rosa mt-auto">Leer más</a>
              </div>
            </article>
          </div>

          {/* Post 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <article className="card blog-card h-100">
              <img src="/assets/img/blog2.png" alt="Post 2" className="blog-thumb img-fluid" />
              <div className="card-body d-flex flex-column">
                <div className="d-flex gap-2 mb-2">
                  <span className="badge badge-topic" style={{backgroundColor: '#FFC0CB', color: '#5D4037'}}>Técnicas</span>
                  <small className="text-muted">03 Sep 2025</small>
                </div>
                <h5 className="card-title">El Récord Guinness del 95</h5>
                <p className="card-text text-secondary">Revive el momento en que colaboramos en la creación de la torta más grande del mundo.</p>
                <a href="/blog/2" className="btn btn-rosa mt-auto">Leer más</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Blogs;