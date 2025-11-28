const productos = [
    {
        id: 1,
        nombre: 'Torta Cuadrada de Chocolate',
        precio: 26000,
        imagen: 'assets/img/torta-cuadrada-chocolate.jpg',
        descripcion: 'Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.',
        forma: 'Cuadrada',
        tamano: 'Mediana',
        destacado: true 
    },
    {
        id: 2,
        nombre: 'Torta Cuadrada de Frutas',
        precio: 28000,
        imagen: 'assets/img/torta-cuadrada-frutas.jpg',
        descripcion: 'Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla, ideal para celebraciones.',
        forma: 'Cuadrada',
        tamano: 'Pequeña',
        destacado: true 
    },
    {
        id: 3,
        nombre: 'Torta Circular de Vainilla',
        precio: 24000,
        imagen: 'assets/img/torta-circular-vainilla.jpg',
        descripcion: 'Bizcocho de vainilla clásico relleno con crema pastelera y cubierto con un glaseado dulce, perfecto para cualquier ocasión.',
        forma: 'Circular',
        tamano: 'Grande'
    },
    {
        id: 4,
        nombre: 'Torta Circular de Manjar',
        precio: 25000,
        imagen: 'assets/img/torta-circular-manjar.jpg',
        descripcion: 'Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clásicos.',
        forma: 'Circular',
        tamano: 'Grande',
        destacado: true 
    },
    {
        id: 5,
        nombre: 'Mousse de Chocolate',
        precio: 5500,
        imagen: 'assets/img/mousse-chocolate.jpg',
        descripcion: 'Postre individual cremoso y suave, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.',
        forma: 'Circular',
        tamano: 'Pequeña' ,
        destacado: true 

    },
    {
        id: 6,
        nombre: 'Tiramisú Clásico',
        precio: 6000,
        imagen: 'assets/img/tiramisu-clasico.jpg',
        descripcion: 'Un postre italiano individual con capas de café, mascarpone y cacao, perfecto para finalizar cualquier comida.',
        forma: 'Cuadrada',
        tamano: 'Mediana',
        destacado: true 
    },
    {
        id: 7,
        nombre: 'Torta Sin Azúcar de Naranja',
        precio: 29000,
        imagen: 'assets/img/torta-sin-azucar-naranja.jpg',
        descripcion: 'Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones más saludables.',
        forma: 'Circular',
        tamano: 'Grande',
        destacado: true 
    },
    {
        id: 8,
        nombre: 'Cheesecake Sin Azúcar',
        precio: 30000,
        imagen: 'assets/img/cheesecake-sin-azucar.jpg',
        descripcion: 'Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.',
        forma: 'Circular',
        tamano: 'Mediana',
        destacado: true 
    },
    {
        id: 9,
        nombre: 'Empanada de Manzana',
        precio: 3500,
        imagen: 'assets/img/empanada-manzana.jpg',
        descripcion: 'Pastelería tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda.',
        
    },
    {
        id: 10,
        nombre: 'Tarta de Santiago',
        precio: 22000,
        imagen: 'assets/img/tarta-santiago.jpg',
        descripcion: 'Tradicional tarta española hecha con almendras, azúcar, y huevos, una delicia para los amantes de los postros clásicos.',
        forma: 'Circular',
        tamano: 'Mediana',
        destacado: true 
    },
    {
        id: 11,
        nombre: 'Brownie Sin Gluten',
        precio: 4000,
        imagen: 'assets/img/brownie-sin-gluten.jpg',
        descripcion: 'Rico y denso, este brownie es perfecto para quienes necesitan evitar el gluten sin sacrificar el sabor.',
        forma: 'Cuadrada',
        tamano: 'Grande'
    },
    {
        id: 12,
        nombre: 'Pan Sin Gluten',
        precio: 7000,
        imagen: 'assets/img/pan-sin-gluten.jpg',
        descripcion: 'Suave y esponjoso, ideal para sándwiches o para acompañar cualquier comida.'
    },
    {
        id: 13,
        nombre: 'Torta Vegana de Chocolate',
        precio: 32000,
        imagen: 'assets/img/torta-vegana-chocolate.jpg',
        descripcion: 'Torta de chocolate húmeda y deliciosa, hecha sin productos de origen animal, perfecta para veganos.',
        forma: 'Circular',
        tamano: 'Pequeña'
    },
    {
        id: 14,
        nombre: 'Galletas Veganas de Avena',
        precio: 12000,
        imagen: 'assets/img/galletas-veganas-avena.jpg',
        descripcion: 'Crujientes y sabrosas, estas galletas son una excelente opción para un snack saludable y vegano.'
    },
    {
        id: 15,
        nombre: 'Torta Especial de Cumpleaños',
        precio: 35000,
        imagen: 'assets/img/torta-cumpleanos.jpg',
        descripcion: 'Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.',
        forma: 'Circular',
        tamano: 'Grande'
    },
    {
        id: 16,
        nombre: 'Torta Especial de Boda',
        precio: 80000,
        imagen: 'assets/img/torta-boda.jpg',
        descripcion: 'Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda.'
    }
];

window.productos = productos;

/*Para mostrar productos */
const list = document.getElementById('product-list');
if (!list) { /* nada que pintar en esta página */ }
else {
productos.forEach(prod => {
  const col = document.createElement('div');
  col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';
    col.innerHTML = `
  <div class="card h-100 shadow-sm">
    <img src="${prod.imagen}" class="card-img-top product-img" alt="${prod.nombre}">
    <div class="card-body d-flex flex-column">
      <h6 class="card-title mb-2">${prod.nombre}</h6>
      <p class="mb-3 fw-bold">$ ${prod.precio.toLocaleString('es-CL')}</p>
      <div class="mt-auto d-flex gap-2">
        <a href="producto.html?id=${prod.id}" class="btn btn-outline-dark btn-sm rounded-pill flex-fill">Ver detalle</a>

        <!-- Usamos comillas simples en el atributo y escapamos los strings con JSON.stringify -->
        <button class="btn btn-rosa btn-sm rounded-pill flex-fill"
          onclick='addToCart({id:${prod.id},name:${JSON.stringify(prod.nombre)},price:${prod.precio},img:${JSON.stringify(prod.imagen)},cantidad:1})'>
          Añadir
        </button>
      </div>
    </div>
  </div>
`;


  list.appendChild(col);
});

}

/*Funcion para filtar por tamaño */
function renderProductos(productosFiltrados) {
  list.innerHTML = '';
  productosFiltrados.forEach(prod => {
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';
    col.innerHTML = `
  <div class="card h-100 shadow-sm">
    <img src="${prod.imagen}" class="card-img-top product-img" alt="${prod.nombre}">
    <div class="card-body d-flex flex-column">
      <h6 class="card-title mb-2">${prod.nombre}</h6>
      <p class="mb-3 fw-bold">$ ${prod.precio.toLocaleString('es-CL')}</p>
      <div class="mt-auto d-flex gap-2">
        <a href="producto.html?id=${prod.id}" class="btn btn-outline-dark btn-sm rounded-pill flex-fill">Ver detalle</a>

        <!-- Usamos comillas simples en el atributo y escapamos los strings con JSON.stringify -->
        <button class="btn btn-rosa btn-sm rounded-pill flex-fill"
          onclick='addToCart({id:${prod.id},name:${JSON.stringify(prod.nombre)},price:${prod.precio},img:${JSON.stringify(prod.imagen)},cantidad:1})'>
          Añadir
        </button>
      </div>
    </div>
  </div>
`;


    list.appendChild(col);
  });
}

const filtroForm = document.querySelector('form');
if (filtroForm) {
  filtroForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Leer valores seleccionados
    const forma = document.querySelector('input[name="forma"]:checked')?.value;
    const tam = document.querySelector('input[name="tam"]:checked')?.value;

    // Filtrar productos
    let filtrados = productos;
    if (forma) {
      filtrados = filtrados.filter(p => p.forma && p.forma.toLowerCase() === forma.toLowerCase());
    }
    if (tam) {
      filtrados = filtrados.filter(p => p.tamano && p.tamano.toLowerCase() === tam.toLowerCase());
    }

    // Renderizar productos filtrados
    renderProductos(filtrados);
  });
}

if (list) {
  renderProductos(productos);
}

/* Botón para limpiar filtros */
const btnClearFilters = document.getElementById('btn-clear-filters');
if (btnClearFilters) {
  btnClearFilters.addEventListener('click', function() {
    // Reiniciar formulario
    filtroForm.reset();

    // Mostrar todos los productos
    renderProductos(productos);
  });
}


