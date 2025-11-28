"use strict";
document.addEventListener("DOMContentLoaded", function(){
  var lista = document.getElementById("lista-carrito");
  var subtotalEl = document.getElementById("subtotal");
  var descuentoEl = document.getElementById("descuento");
  var totalEl = document.getElementById("total");
  var codigoEl = document.getElementById("codigo");
  var aplicarBtn = document.getElementById("aplicar");
  var pagarBtn = document.getElementById("pagar");
  var msg = document.getElementById("msg-cupon");
  var cupon = { tipo:"none", valor:0 };

  function money(n){ if(isNaN(n)) n=0; return "$ " + Math.round(n).toLocaleString("es-CL"); }

  function render(){
    var cart = getCart();
    lista.innerHTML = "";
    if(!cart.length){
      lista.innerHTML = '<div class="alert alert-warning">Tu carrito está vacío.</div>';
      subtotalEl.textContent = money(0);
      descuentoEl.textContent = "- " + money(0);
      totalEl.textContent = money(0);
      pagarBtn.disabled = true;
      return;
    }
    pagarBtn.disabled = false;

    cart.forEach(function(item){
      var row = document.createElement("div");
      row.className = "card border-0 shadow-sm rounded-4";
      row.innerHTML =
        '<div class="card-body d-flex gap-3 align-items-start">'+
          '<img src="'+(item.imagen||"")+'" alt="'+(item.nombre||"")+'" class="rounded" style="width:84px;height:84px;object-fit:cover">'+
          '<div class="flex-grow-1">'+
            '<div class="d-flex justify-content-between align-items-start">'+
              '<strong>'+ (item.nombre||"Producto") +'</strong>'+
              '<button type="button" class="btn btn-outline-choco btn-sm rounded-pill" data-act="rm">Eliminar</button>'+
            '</div>'+
            '<div class="d-flex justify-content-between align-items-center mt-2">'+
              '<div class="d-flex align-items-center gap-2">'+
                '<label class="form-label m-0 small">Cant.</label>'+
                '<input type="number" class="form-control form-control-sm" style="width:80px" min="1" value="'+(item.cantidad||1)+'" data-act="qty">'+
              '</div>'+
              '<div class="fw-bold">$ '+ Number(item.precio||0).toLocaleString("es-CL") +'</div>'+
            '</div>'+
          '</div>'+
        '</div>';
      lista.appendChild(row);

      var qty = row.querySelector('[data-act="qty"]');
      qty.addEventListener("change", function(){
        var q = parseInt(qty.value,10);
        if(isNaN(q) || q<1){ q=1; qty.value=1; }
        var c = getCart();
        var idx = c.findIndex(function(it){ return String(it.id)===String(item.id); });
        if(idx>-1){ c[idx].cantidad = q; setCart(c); updateTotals(); }
      });

      var rm = row.querySelector('[data-act="rm"]');
      rm.addEventListener("click", function(){
        removeFromCart(item.id);
        render();
      });
    });

    updateTotals();
  }

  function updateTotals(){
    var cart = getCart();
    var subtotal = cart.reduce(function(acc,it){ return acc + (Number(it.precio||0)*(Number(it.cantidad||1))); }, 0);
    var descuento = 0;
    if(cupon.tipo==="porcentaje"){ descuento = subtotal * cupon.valor; }
    else if(cupon.tipo==="fijo"){ descuento = cupon.valor; }
    if(descuento>subtotal) descuento=subtotal;
    var total = subtotal - descuento;

    subtotalEl.textContent = money(subtotal);
    descuentoEl.textContent = "- " + money(descuento);
    totalEl.textContent = money(total);
  }

  aplicarBtn.addEventListener("click", function(){
    var code = (codigoEl.value||"").trim().toUpperCase();
    if(!code){ cupon={tipo:"none",valor:0}; msg.textContent=""; updateTotals(); return; }
    if(code==="SWEET10"){ cupon={tipo:"porcentaje", valor:0.10}; msg.textContent="Cupón aplicado: 10% de descuento"; }
    else if(code==="DULCE2000"){ cupon={tipo:"fijo", valor:2000}; msg.textContent="Cupón aplicado: $ 2.000 de descuento"; }
    else { cupon={tipo:"none",valor:0}; msg.textContent="Cupón no válido"; }
    updateTotals();
  });

  pagarBtn.addEventListener("click", function(){
    alert("Procediendo al pago…");
  });

  render();
});
