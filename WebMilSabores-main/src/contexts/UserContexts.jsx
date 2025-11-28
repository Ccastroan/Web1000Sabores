import { createContext, useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

// Contexto para manejar el estado del usuario (logueado o no, datos del usuario)
export const UserContext = createContext();

// Proveedor del contexto
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Estado inicial sin usuario
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        // Usuario autenticado, obtener datos adicionales desde Firestore
        try {
          const userDoc = await getDoc(doc(db, "users", authUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              uid: authUser.uid,
              email: authUser.email,
              ...userData // Incluye name, role, createdAt, etc.
            });
          } else {
            // Si no existe el documento en Firestore, crear un usuario básico
            setUser({
              uid: authUser.uid,
              email: authUser.email
            });
          }
        } catch (error) {
          console.error("Error obteniendo datos de usuario:", error);
          setUser({
            uid: authUser.uid,
            email: authUser.email
          });
        }
      } else {
        // Usuario no autenticado
        setUser(null);
      }
      setLoading(false);
    });

    // Limpiar el listener cuando el componente se desmonte
    return () => unsubscribe();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};
