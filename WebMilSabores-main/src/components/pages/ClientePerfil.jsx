import React, { useState, useEffect } from 'react';
// Eliminar import de UserContext
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useNavigate } from 'react-router-dom';

const ClientePerfil = () => {
  // Eliminar useContext(UserContext)
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (!authUser) {
        // Usuario no autenticado, redirigir al login
        navigate('/login');
      } else {
        // Verificar si el usuario tiene rol de cliente
        try {
          const userDoc = await getDoc(doc(db, "users", authUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            if (userData.role === 'admin') {
              // Si es admin, redirigir al perfil de admin
              navigate('/admin-perfil');
            } else {
              setUserData({
                uid: authUser.uid,
                email: authUser.email,
                ...userData
              });
            }
          } else {
            // Documento de usuario no existe, redirigir al login
            navigate('/login');
          }
        } catch (error) {
          console.error("Error obteniendo datos de usuario:", error);
          navigate('/login');
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="py-5 bg-crema d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className="spinner-border text-rosa" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="mx-auto" style={{ maxWidth: '1080px' }}>
          <div className="card card-pastel p-4 p-lg-5">
            <div className="accent"></div>
            
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="mb-0">Mi Perfil</h4>
              <button 
                onClick={handleLogout}
                className="btn btn-outline-secondary btn-sm"
              >
                Cerrar sesión
              </button>
            </div>
            
            {userData && (
              <div className="row">
                <div className="col-12 mb-5"> {/* Aumentar el margen inferior */}
                  <h5 className="text-rosa">Información de Mi Cuenta</h5>
                  <div className="card bg-light p-3">
                    <p><strong>Nombre:</strong> {userData.name}</p>
                    <p><strong>Email:</strong> {userData.email}</p>
                    <p><strong>Rol:</strong> <span className="badge bg-success">Cliente</span></p>
                    <p><strong>Fecha de registro:</strong> {userData.createdAt?.toDate ? userData.createdAt.toDate().toLocaleDateString() : 'N/A'}</p>
                  </div>
                </div>
                
                <div className="col-12">
                  <h5 className="text-rosa">Mi Cuenta</h5>
                  <div className="row g-3">
                    <div className="col-md-6 col-lg-4">
                      <div className="card h-100 text-center p-3 bg-light border-0 shadow-sm">
                        <div className="card-body d-flex flex-column align-items-center justify-content-center">
                          <i className="bi bi-person fs-1 text-rosa mb-2"></i>
                          <h6 className="card-title">Mis Datos</h6>
                          <p className="card-text small">Ver y editar información personal</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="card h-100 text-center p-3 bg-light border-0 shadow-sm">
                        <div className="card-body d-flex flex-column align-items-center justify-content-center">
                          <i className="bi bi-cart fs-1 text-rosa mb-2"></i>
                          <h6 className="card-title">Mis Compras</h6>
                          <p className="card-text small">Ver historial de compras</p>
                          
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="card h-100 text-center p-3 bg-light border-0 shadow-sm">
                        <div className="card-body d-flex flex-column align-items-center justify-content-center">
                          <i className="bi bi-heart fs-1 text-rosa mb-2"></i>
                          <h6 className="card-title">Favoritos</h6>
                          <p className="card-text small">Productos guardados</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ClientePerfil;