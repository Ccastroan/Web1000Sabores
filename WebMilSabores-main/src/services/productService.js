import { collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc, query, where } from 'firebase/firestore';
import { db } from '../config/firebase';

const COLLECTION_NAME = 'productos';

// Get all products
export const getAllProducts = async () => {
  try {
    const q = query(collection(db, COLLECTION_NAME));
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error getting products: ', error);
    throw error;
  }
};

// Get product by ID
export const getProductById = async (id) => {
  try {
    const productDoc = await getDoc(doc(db, COLLECTION_NAME, id));
    if (productDoc.exists()) {
      return { id: productDoc.id, ...productDoc.data() };
    } else {
      console.log('No such document!');
      return null;
    }
  } catch (error) {
    console.error('Error getting product: ', error);
    throw error;
  }
};

// Add a new product
export const addProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), productData);
    console.log('Document written with ID: ', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error adding product: ', error);
    throw error;
  }
};

// Update an existing product
export const updateProduct = async (id, productData) => {
  try {
    const productRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(productRef, productData);
    console.log('Document updated with ID: ', id);
  } catch (error) {
    console.error('Error updating product: ', error);
    throw error;
  }
};

// Delete a product
export const deleteProduct = async (id) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
    console.log('Document deleted with ID: ', id);
  } catch (error) {
    console.error('Error deleting product: ', error);
    throw error;
  }
};

// Get products by filter (forma or tamaño)
export const getProductsByFilter = async (forma = null, tamano = null) => {
  try {
    let q = query(collection(db, COLLECTION_NAME));
    
    if (forma) {
      q = query(collection(db, COLLECTION_NAME), where('forma', '==', forma));
    }
    
    if (tamano) {
      if (forma) {
        q = query(collection(db, COLLECTION_NAME), where('forma', '==', forma), where('tamano', '==', tamano));
      } else {
        q = query(collection(db, COLLECTION_NAME), where('tamano', '==', tamano));
      }
    }
    
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error getting filtered products: ', error);
    throw error;
  }
};

// Get featured products
export const getFeaturedProducts = async () => {
  try {
    const q = query(collection(db, COLLECTION_NAME), where('destacado', '==', true));
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error getting featured products: ', error);
    throw error;
  }
};