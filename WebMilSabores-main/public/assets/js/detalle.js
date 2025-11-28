// detalle.js
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// busca el producto en la lista global "productos"
const producto = productos.find(p => p.id == id);

const contenedor = document.getElementById("detalle-producto");

if (producto) {
  contenedor.innerHTML = `
    <div class="col-md-6">
        <img src="${producto.imagen}" alt="${producto.nombre}"
     class="img-fluid w-50 mx-auto d-block rounded shadow">
    </div>
    <div class="col-md-6">
      <h2>${producto.nombre}</h2>
      <p class="fw-bold fs-4">$ ${producto.precio.toLocaleString("es-CL")}</p>
      <p>${producto.descripcion}</p>

      <label class="form-label">Cantidad</label>
      <input type="number" id="cantidad" value="1" min="1" class="form-control w-25 mb-3">

      <button class="btn btn-rosa" onclick="agregarAlCarrito(${producto.id})">
        Añadir al carrito
      </button>
    </div>
  `;
} else {
  contenedor.innerHTML = `<p>Producto no encontrado</p>`;
}

function agregarAlCarrito(id){
  var lista = (typeof productos !== "undefined" ? productos : (window.productos||[]));
  var p = lista.find(function(x){ return Number(x.id)===Number(id); });
  if (!p){ alert("Producto no encontrado"); return; }
  var q = parseInt((document.getElementById("cantidad")||{}).value||"1",10) || 1;
  addToCart({ id:p.id, name:p.nombre, price:p.precio, img:p.imagen, cantidad:q });
  alert("Añadiste "+q+" unidad(es) de "+p.nombre+" ✅");
  // Debug opcional: console.log(getCart());
}