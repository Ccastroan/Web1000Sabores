import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../../contexts/UserContexts';
import { useNavigate } from 'react-router-dom';
import { getAuth, signOut } from 'firebase/auth';
import { getEstadisticasGenerales, getProductosEnOferta, getUsuarios, getContactosPorUsuario } from '../../services/dashboardService';

const DashboardAdmin = () => {
  const { user, loading } = useContext(UserContext);
  const navigate = useNavigate();
  const [estadisticas, setEstadisticas] = useState({
    totalProductos: 0,
    productosEnOferta: 0,
    totalUsuarios: 0,
    totalContactos: 0,
    porcentajeOfertas: 0
  });
  const [productosOferta, setProductosOferta] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [contactosPorUsuario, setContactosPorUsuario] = useState([]);
  const [cargandoDatos, setCargandoDatos] = useState(true);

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
    const cargarDatos = async () => {
      // Esperar a que termine de cargar la información del usuario
      if (loading) {
        return;
      }

      // Verificar si el usuario está definido y tiene rol de admin
      if (!user) {
        console.log("Usuario no autenticado");
        navigate('/login');
        return;
      }

      if (user.role !== 'admin') {
        console.log("Usuario no es admin, role actual:", user.role);
        navigate('/cliente-perfil');
        return;
      }

      console.log("Usuario es admin, cargando datos...");

      try {
        // Cargar estadísticas generales
        const stats = await getEstadisticasGenerales();
        console.log("Estadísticas cargadas:", stats);
        setEstadisticas(stats);

        // Cargar productos en oferta
        const productos = await getProductosEnOferta();
        console.log("Productos en oferta cargados:", productos);
        setProductosOferta(productos);

        // Cargar usuarios
        const users = await getUsuarios();
        console.log("Usuarios cargados:", users.length);
        setUsuarios(users);

        // Cargar contactos por usuario
        const contactos = await getContactosPorUsuario();
        console.log("Contactos por usuario cargados:", contactos);
        setContactosPorUsuario(contactos);
      } catch (error) {
        console.error("Error al cargar datos del dashboard:", error);
      } finally {
        setCargandoDatos(false);
      }
    };

    cargarDatos();
  }, [user, loading, navigate]);

  if (loading || cargandoDatos) {
    return (
      <div className="py-5 bg-crema d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className="spinner-border text-rosa" role="status">
          <span className="visually-hidden">Cargando dashboard...</span>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null; // Ya se manejó la redirección en el useEffect
  }

  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Dashboard de Administración</h2>
          <button
            onClick={handleLogout}
            className="btn btn-outline-secondary btn-sm"
          >
            Cerrar sesión
          </button>
        </div>

        {/* Estadísticas generales */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card text-center bg-light">
              <div className="card-body">
                <h5 className="card-title">{estadisticas.totalProductos}</h5>
                <p className="card-text">Productos</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-center bg-light">
              <div className="card-body">
                <h5 className="card-title">{estadisticas.productosEnOferta}</h5>
                <p className="card-text">En Oferta</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-center bg-light">
              <div className="card-body">
                <h5 className="card-title">{estadisticas.porcentajeOfertas}%</h5>
                <p className="card-text">Ofertas</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-center bg-light">
              <div className="card-body">
                <h5 className="card-title">{estadisticas.totalUsuarios}</h5>
                <p className="card-text">Usuarios</p>
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas adicionales */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card text-center bg-light">
              <div className="card-body">
                <h5 className="card-title">{estadisticas.totalContactos}</h5>
                <p className="card-text">Contactos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Productos en oferta */}
        <div className="card mb-4">
          <div className="card-header">
            <h4>Productos en Oferta</h4>
          </div>
          <div className="card-body">
            {productosOferta.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Precio Original</th>
                      <th>Precio Oferta</th>
                      <th>Ahorro</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productosOferta.map(producto => (
                      <tr key={producto.id}>
                        <td>{producto.nombre}</td>
                        <td>${producto.precio.toLocaleString('es-CL')}</td>
                        <td>${producto.precioOferta.toLocaleString('es-CL')}</td>
                        <td>${(producto.precio - producto.precioOferta).toLocaleString('es-CL')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No hay productos en oferta actualmente.</p>
            )}
          </div>
        </div>

        {/* Contactos por usuario */}
        <div className="card mb-4">
          <div className="card-header">
            <h4>Contactos por Usuario</h4>
          </div>
          <div className="card-body">
            {contactosPorUsuario.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Usuario (Email)</th>
                      <th>Cantidad de Contactos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contactosPorUsuario.map((contacto, index) => (
                      <tr key={index}>
                        <td>{contacto.usuario}</td>
                        <td>{contacto.cantidad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No hay contactos registrados actualmente.</p>
            )}
          </div>
        </div>

        {/* Usuarios registrados */}
        <div className="card">
          <div className="card-header">
            <h4>Usuarios Registrados</h4>
          </div>
          <div className="card-body">
            {usuarios.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th>Rol</th>
                      <th>Fecha de Registro</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map(usuario => (
                      <tr key={usuario.id}>
                        <td>{usuario.name}</td>
                        <td>{usuario.email}</td>
                        <td>
                          <span className={`badge ${usuario.role === 'admin' ? 'bg-danger' : 'bg-success'}`}>
                            {usuario.role}
                          </span>
                        </td>
                        <td>
                          {usuario.createdAt ?
                            new Date(usuario.createdAt?.toDate ? usuario.createdAt.toDate() : usuario.createdAt).toLocaleDateString('es-CL')
                            : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No hay usuarios registrados actualmente.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default DashboardAdmin;