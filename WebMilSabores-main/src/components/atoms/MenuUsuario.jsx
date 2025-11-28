import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContexts';
import { getAuth, signOut } from 'firebase/auth';

const MenuUsuario = () => {
  const { user } = useContext(UserContext);
  
  const handleLogout = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      window.location.href = '/'; // Recargar la página para que se actualice el estado
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  if (!user) {
    // Si no hay usuario, mostrar enlace para login/registro
    return (
      <div className="d-flex align-items-center">
        <Link to="/login" className="btn btn-outline-dark btn-sm me-2">
          Iniciar Sesión
        </Link>
        <Link to="/registro" className="btn btn-rosa btn-sm">
          Registrarse
        </Link>
      </div>
    );
  }

  // Si hay usuario, mostrar menú desplegable con su nombre
  return (
    <div className="dropdown">
      <button 
        className="btn btn-outline-dark dropdown-toggle" 
        type="button" 
        id="userMenu" 
        data-bs-toggle="dropdown" 
        aria-expanded="false"
      >
        <i className="bi bi-person-circle me-1"></i>
        {user.name || user.email.split('@')[0]} {/* Mostrar nombre o parte del email */}
      </button>
      <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
        <li>
          <span className="dropdown-item-text small text-muted">
            {user.email}
          </span>
        </li>
        <li><hr className="dropdown-divider" /></li>
        <li>
          <Link className="dropdown-item" to={user.role === 'admin' ? '/admin-perfil' : '/cliente-perfil'}>
            <i className="bi bi-person me-2"></i>
            Mi Perfil
          </Link>
        </li>
        {user.role === 'admin' && (
          <li>
            <Link className="dropdown-item" to="/dashboard">
              <i className="bi bi-graph-up me-2"></i>
              Dashboard
            </Link>
          </li>
        )}
        <li><hr className="dropdown-divider" /></li>
        <li>
          <button className="dropdown-item text-danger" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-2"></i>
            Cerrar Sesión
          </button>
        </li>
      </ul>
    </div>
  );
};

export default MenuUsuario;