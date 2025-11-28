document.addEventListener('DOMContentLoaded', function () {
  const destacadosList = document.getElementById("destacados-list");

  if (destacadosList) {
    const destacados = productos.filter(p => p.destacado);

    destacados.forEach(prod => {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-md-4 col-lg-3";
      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${prod.imagen}" class="card-img-top product-img" alt="${prod.nombre}">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title mb-2">${prod.nombre}</h6>
            <p class="mb-3 fw-bold">$ ${prod.precio.toLocaleString('es-CL')}</p>
            <div class="mt-auto d-flex gap-2">
              <a href="producto.html?id=${prod.id}" 
                 class="btn btn-outline-dark btn-sm rounded-pill flex-fill">Ver detalle</a>
              <button class="btn btn-rosa btn-sm rounded-pill flex-fill btn-add">Añadir</button>
            </div>
          </div>
        </div>
      `;

      // mismo comportamiento de añadir al carrito
      col.querySelector('.btn-add').addEventListener('click', () => {
        if (typeof addToCart === 'function') {
          addToCart({ id: prod.id, name: prod.nombre, price: prod.precio, img: prod.imagen });
        }
      });

      destacadosList.appendChild(col);
    });
  }
});
