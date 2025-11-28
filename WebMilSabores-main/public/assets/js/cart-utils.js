"use strict";
(function(){
  function getCart(){ try{ return JSON.parse(localStorage.getItem("carrito")||"[]"); }catch(e){ return []; } }
  function setCart(c){ localStorage.setItem("carrito", JSON.stringify(c)); }

  function addToCart(item){
    if(!item || item.id==null) return;
    var cart=getCart();
    var i=cart.findIndex(function(it){ return String(it.id)===String(item.id); });
    if(i>-1){ cart[i].cantidad=(cart[i].cantidad||1)+(item.cantidad||1); }
    else { cart.push({ id:item.id, nombre:item.name||item.nombre, precio:item.price||item.precio, imagen:item.img||item.imagen, cantidad:item.cantidad||1 }); }
    setCart(cart);
  }

  function removeFromCart(id){
    var cart=getCart().filter(function(it){ return String(it.id)!==String(id); });
    setCart(cart);
  }

  window.getCart=getCart;
  window.setCart=setCart;
  window.addToCart=addToCart;
  window.removeFromCart=removeFromCart;
})();
