import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getUserRole } from '../../services/firestoreService';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "El correo es obligatorio";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Correo inválido";
    }

    // Validación de contraseña
    if (!formData.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (formData.password.length < 4) {
      newErrors.password = "La contraseña debe tener al menos 4 caracteres";
    }

    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ show: false, message: '', type: '' });
    
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      try {
        const auth = getAuth();
        const userCredential = await signInWithEmailAndPassword(
          auth, 
          formData.email, 
          formData.password
        );
        
        const userId = userCredential.user.uid;
        console.log("UID del usuario después de login:", userId);
        
        // Obtener el rol del usuario desde Firestore
        const userRole = await getUserRole(userId);
        console.log("Rol del usuario obtenido:", userRole);
        
        setAlert({
          show: true,
          message: '¡Inicio de sesión exitoso! Bienvenido de nuevo.',
          type: 'success'
        });
        
        // Limpiar formulario
        setFormData({
          email: '',
          password: ''
        });
        
        // Redirigir según rol
        setTimeout(() => {
          console.log("Redirigiendo según rol:", userRole);
          if (userRole === 'admin') {
            console.log("Redirigiendo a perfil de admin");
            navigate('/admin-perfil');
          } else {
            console.log("Redirigiendo a perfil de cliente");
            navigate('/cliente-perfil');
          }
        }, 1500);
        
      } catch (error) {
        console.error("Error en login:", error);
        let errorMessage = 'Error en el inicio de sesión';
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
          errorMessage = 'Correo o contraseña incorrectos';
        } else if (error.code === 'auth/invalid-email') {
          errorMessage = 'Formato de correo electrónico inválido';
        } else {
          errorMessage = error.message || 'Ocurrió un error inesperado';
        }
        
        setAlert({
          show: true,
          message: errorMessage,
          type: 'danger'
        });
      } finally {
        setLoading(false);
      }
    } else {
      setErrors(newErrors);
      setLoading(false);
    }
  };

  return (
    <main className="py-5 bg-crema">
      <div className="container">
        <div className="mx-auto" style={{ maxWidth: '1080px' }}>
          <div className="card card-pastel p-4 p-lg-5">
            <div className="accent"></div>
            <h4 className="mb-4 text-center">Iniciar sesión</h4>

            {alert.show && (
              <div className={`alert alert-${alert.type}`} role="alert">
                {alert.message}
              </div>
            )}

            <form onSubmit={handleLogin} noValidate>
              <div className="row g-3 g-lg-4">
                <div className="col-12">
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label small">
                      Correo
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      value={formData.email}
                      onChange={handleChange}
                      maxLength="100"
                      required
                      disabled={loading}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label small">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      value={formData.password}
                      onChange={handleChange}
                      minLength="4"
                      maxLength="10"
                      required
                      disabled={loading}
                    />
                    {errors.password && (
                      <div className="invalid-feedback">{errors.password}</div>
                    )}
                  </div>
                </div>

                <div className="col-12">
                  <button 
                    type="submit" 
                    className="btn btn-rosa w-100 rounded-pill py-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Procesando...
                      </>
                    ) : (
                      "Iniciar sesión"
                    )}
                  </button>
                </div>
                
                <div className="col-12">
                  <p className="text-center mt-3 mb-0 small">
                    ¿No tienes una cuenta?{' '}
                    <Link to="/registro" className="link-choco">
                      Regístrate aquí
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;