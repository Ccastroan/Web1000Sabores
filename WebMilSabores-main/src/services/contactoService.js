import { db } from "../config/firebase";
import { collection, addDoc, getDocs, doc, getDoc, serverTimestamp } from "firebase/firestore";

// Enviar un nuevo contacto
export async function enviarContacto(contactoData) {
  try {
    const contacto = {
      ...contactoData,
      fecha: serverTimestamp(),
      estado: 'nuevo'
    };
    
    const docRef = await addDoc(collection(db, "contactos"), contacto);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error al enviar contacto:", error);
    return { success: false, error: error.message };
  }
}

// Obtener todos los contactos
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

// Obtener un contacto por ID
export async function getContactoById(id) {
  try {
    const docRef = doc(db, "contactos", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No se encontró el documento con ID:", id);
      return null;
    }
  } catch (error) {
    console.error("Error al obtener contacto por ID:", error);
    return null;
  }
}