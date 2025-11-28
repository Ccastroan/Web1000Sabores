import { db } from "../config/firebase";
import { collection, getDocs, doc, getDoc, updateDoc } from "firebase/firestore";

// Obtener todos los productos
export async function getProductos() {
  try {
    const querySnapshot = await getDocs(collection(db, "productos")); // Ajusta el nombre de la colección según corresponda
    const productos = [];
    querySnapshot.forEach((doc) => {
      productos.push({ id: doc.id, ...doc.data() });
    });
    return productos;
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
}

// Obtener un producto por ID
export async function getProductoById(id) {
  try {
    const docRef = doc(db, "productos", id); // Ajusta el nombre de la colección según corresponda
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No se encontró el documento con ID:", id);
      return null;
    }
  } catch (error) {
    console.error("Error al obtener producto por ID:", error);
    return null;
  }
}

// Actualizar stock de un producto
export async function actualizarStockProducto(id, cantidad) {
  try {
    const docRef = doc(db, "productos", id);
    const productoDoc = await getDoc(docRef);
    
    if (productoDoc.exists()) {
      const productoData = productoDoc.data();
      const stockActual = productoData.stock || 0;
      const nuevoStock = Math.max(0, stockActual - cantidad); // No permitir stock negativo
      
      await updateDoc(docRef, {
        stock: nuevoStock
      });
      
      return { success: true, nuevoStock: nuevoStock };
    } else {
      return { success: false, error: "Producto no encontrado" };
    }
  } catch (error) {
    console.error("Error al actualizar stock del producto:", error);
    return { success: false, error: error.message };
  }
}