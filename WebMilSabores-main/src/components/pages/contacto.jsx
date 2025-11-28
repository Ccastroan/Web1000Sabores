import React, { useState, useContext } from 'react';
import { UserContext } from '../../contexts/UserContexts';
import { enviarContacto } from '../../services/contactoService';

const Contacto = () => {
  const { user } = useContext(UserContext);
  const [formData, setFormData] = useState({
    nombre: '',
    correo: user ? user.email : '',
    mensaje: ''
  });
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Si el usuario está logueado, no permitir editar el correo
    if (name === 'correo' && user) {
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Crear el objeto de contacto para guardar en Firestore
      const contactoData = {
        nombre: formData.nombre,
        correo: formData.correo,
        mensaje: formData.mensaje,
        usuarioRealizoContacto: user ? user.email : formData.correo,
      };
      
      // Enviar contacto usando el servicio
      const result = await enviarContacto(contactoData);
      
      if (result.success) {
        setAlert({
          show: true,
          message: '¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.',
          type: 'success'
        });
        
        // Limpiar formulario
        setFormData({
          nombre: '',
          correo: user ? user.email : '',
          mensaje: ''
        });
      } else {
        throw new Error('No se pudo enviar el contacto');
      }
    } catch (error) {
      console.error('Error al enviar el mensaje:', error);
      setAlert({
        show: true,
        message: 'Ocurrió un error al enviar tu mensaje. Por favor, intenta nuevamente.',
        type: 'danger'
      });
    }
  };

  return (
    <main className="py-5 bg-crema">
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card contact-card shadow-lg">
              <div className="card-header text-center">
                <h4 className="mb-0">
                  <i className="bi bi-envelope-heart me-2"></i>Contáctanos
                </h4>
              </div>
              <div className="card-body p-4">
                {alert.show && (
                  <div className={`alert alert-${alert.type} mb-4`} role="alert">
                    {alert.message}
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input 
                      type="text" 
                      className="form-control custom-input" 
                      id="nombre" 
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Escribe tu nombre" 
                      required 
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label">Correo</label>
                    <input 
                      type="email" 
                      className="form-control custom-input" 
                      id="correo" 
                      name="correo"
                      value={formData.correo}
                      onChange={handleChange}
                      placeholder={user ? "Correo del usuario logueado" : "ejemplo@gmail.com"}
                      required 
                      readOnly={user ? true : false}
                      style={user ? { backgroundColor: '#9d5a4eff', cursor: 'not-allowed' } : {}}
                    />
                    {user && (
                      <small className="form-text text-muted">
                        Este campo está bloqueado porque estás logueado con tu cuenta
                      </small>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="mensaje" className="form-label">Mensaje</label>
                    <textarea 
                      className="form-control custom-input" 
                      id="mensaje" 
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      rows="4" 
                      placeholder="Escribe tu mensaje..." 
                      required
                    ></textarea>
                  </div>

                  <div className="d-grid">
                    <button type="submit" className="btn btn-rosa">Enviar</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contacto;