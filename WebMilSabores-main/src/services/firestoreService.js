import { db } from "../config/firebase";
import { collection, addDoc, doc, setDoc, getDoc } from "firebase/firestore";

// Función para crear usuario cliente (por defecto)
export async function addUser(user) {
    try {
        const userRef = doc(collection(db, "users"));
        await setDoc(userRef, {
            ...user,
            role: 'cliente', // Todos los que se registran normalmente son clientes
            createdAt: new Date()
        });
        return userRef;
    } catch (error) {
        console.error("Error adding user: ", error);
        throw error;
    }
}

// Función para crear usuario administrador (método especial)
export async function addAdminUser(user) {
    try {
        const userRef = doc(collection(db, "users"));
        await setDoc(userRef, {
            ...user,
            role: 'admin',
            createdAt: new Date()
        });
        return userRef;
    } catch (error) {
        console.error("Error adding admin user: ", error);
        throw error;
    }
}

// Función para obtener rol de usuario
export async function getUserRole(userId) {
    try {
        console.log("Obteniendo rol para userId:", userId);
        const userDoc = await getDoc(doc(db, "users", userId));
        console.log("Documento existe:", userDoc.exists());
        if (userDoc.exists()) {
            const userData = userDoc.data();
            console.log("Datos del usuario:", userData);
            const role = userData.role || 'cliente';
            console.log("Rol obtenido:", role);
            return role;
        }
        console.log("Documento no existe para userId:", userId);
        return 'cliente';
    } catch (error) {
        console.error("Error getting user role: ", error);
        return 'cliente';
    }
}