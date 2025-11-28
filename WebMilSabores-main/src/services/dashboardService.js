import { db } from "../config/firebase";
import { collection, getDocs, query, where, orderBy, limit, getDoc, doc } from "firebase/firestore";
import { getProductos } from "./productoService";

// Obtener estadísticas generales
export async function getEstadisticasGenerales() {
  try {
    // Obtener todos los productos
    const productos = await getProductos();

    // Contar productos en oferta
    const productosEnOferta = productos.filter(p => p.precioOferta && p.precioOferta < p.precio);

    // Contar productos totales
    const totalProductos = productos.length;

    // Contar usuarios (asumiendo que están en la colección "users")
    const usersSnapshot = await getDocs(collection(db, "users"));
    const totalUsuarios = usersSnapshot.size;

    // Contar contactos (asumiendo que están en la colección "contactos")
    const contactosSnapshot = await getDocs(collection(db, "contactos"));
    const totalContactos = contactosSnapshot.size;

    return {
      totalProductos,
      productosEnOferta: productosEnOferta.length,
      totalUsuarios,
      totalContactos,
      porcentajeOfertas: totalProductos > 0 ? Math.round((productosEnOferta.length / totalProductos) * 100) : 0
    };
  } catch (error) {
    console.error("Error al obtener estadísticas generales:", error);
    return {
      totalProductos: 0,
      productosEnOferta: 0,
      totalUsuarios: 0,
      totalContactos: 0,
      porcentajeOfertas: 0
    };
  }
}

// Obtener productos en oferta
export async function getProductosEnOferta() {
  try {
    const productos = await getProductos();
    return productos.filter(p => p.precioOferta && p.precioOferta < p.precio);
  } catch (error) {
    console.error("Error al obtener productos en oferta:", error);
    return [];
  }
}

// Obtener usuarios
export async function getUsuarios() {
  try {
    const querySnapshot = await getDocs(collection(db, "users"));
    const usuarios = [];
    querySnapshot.forEach((doc) => {
      usuarios.push({ id: doc.id, ...doc.data() });
    });
    return usuarios;
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    return [];
  }
}

// Obtener contactos
export async function getContactos() {
  try {
    const querySnapshot = await getDocs(collection(db, "contactos"));
    const contactos = [];
    querySnapshot.forEach((doc) => {
      contactos.push({ id: doc.id, ...doc.data() });
    });
    return contactos;
  } catch (error) {
    console.error("Error al obtener contactos:", error);
    return [];
  }
}

// Obtener contactos por usuario
export async function getContactosPorUsuario() {
  try {
    const contactos = await getContactos();
    
    // Agrupar contactos por usuarioRealizoContacto (correo del usuario o correo ingresado)
    const contactosPorUsuario = contactos.reduce((acc, contacto) => {
      const usuario = contacto.usuarioRealizoContacto;
      if (!acc[usuario]) {
        acc[usuario] = {
          usuario: usuario,
          cantidad: 0,
          contactos: []
        };
      }
      acc[usuario].cantidad++;
      acc[usuario].contactos.push(contacto);
      return acc;
    }, {});

    // Convertir objeto a array y ordenar por cantidad de contactos
    return Object.values(contactosPorUsuario).sort((a, b) => b.cantidad - a.cantidad);
  } catch (error) {
    console.error("Error al obtener contactos por usuario:", error);
    return [];
  }
}