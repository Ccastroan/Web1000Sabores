import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { addUser } from '../../services/firestoreService';
import { db } from '../../config/firebase';
import { doc, setDoc } from 'firebase/firestore';

const FormUsuario = () => {
  const [formData, setFormData] = useState({
    name: '',
    nacimiento: '',
    email: '',
    emailConfirm: '',
    phone: '',
    password: '',
    confirmPassword: '',
    codigo: '',
    region: '',
    comuna: ''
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
    
    // Validación de nombre
    if (!formData.name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Correo inválido";
    }
    if (formData.email !== formData.emailConfirm) {
      newErrors.emailConfirm = "Los correos no coinciden";
    }

    // Validación de contraseña
    if (formData.password.length < 4 || formData.password.length > 10) {
      newErrors.password = "Contraseña debe tener entre 4 y 10 caracteres";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    // Validación de fecha de nacimiento
    if (!formData.nacimiento) {
      newErrors.nacimiento = "La fecha de nacimiento es obligatoria";
    }

    // Validación de región y comuna
    if (!formData.region) {
      newErrors.region = "La región es obligatoria";
    }
    if (!formData.comuna) {
      newErrors.comuna = "La comuna es obligatoria";
    }

    // Validación de teléfono (opcional pero con formato)
    if (formData.phone) {
      const phoneRegex = /^\+?56\s?9\s?\d{4}\s?\d{4}$/;
      if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = "Formato inválido. Ejemplo: +56 9 1234 5678";
      }
    }

    return newErrors;
  };

  const registerUser = async (userData) => {
    const auth = getAuth();
    
    try {
      // Registrar usuario con Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      
      const user = userCredential.user;
      
      // Siempre crear como cliente (no se puede registrar como admin desde aquí)
      const userRole = 'cliente';
      
      // Guardar datos adicionales del usuario en Firestore
      const userDoc = {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        nacimiento: formData.nacimiento,
        region: formData.region,
        comuna: formData.comuna,
        codigo: formData.codigo,
        role: userRole,
        createdAt: new Date()
      };
      
      // Guardar en Firestore
      await setDoc(doc(db, "users", user.uid), userDoc);
      
      return { user, role: userRole };
    } catch (error) {
      console.error("Error en el registro:", error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ show: false, message: '', type: '' });
    
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      try {
        const result = await registerUser(formData);
        
        setAlert({
          show: true,
          message: '¡Registro exitoso! Bienvenido a Mil Sabores.',
          type: 'success'
        });
        
        // Limpiar formulario
        setFormData({
          name: '',
          nacimiento: '',
          email: '',
          emailConfirm: '',
          phone: '',
          password: '',
          confirmPassword: '',
          codigo: '',
          region: '',
          comuna: ''
        });
        
        // Redirigir según el rol del usuario recién creado
        setTimeout(() => {
          // Siempre redirigir a perfil de cliente porque todos los que se registran aquí son clientes
          navigate('/cliente-perfil');
        }, 2000);
        
      } catch (error) {
        let errorMessage = 'Error en el registro';
        if (error.code === 'auth/email-already-in-use') {
          errorMessage = 'Este correo electrónico ya está registrado';
        } else if (error.code === 'auth/weak-password') {
          errorMessage = 'La contraseña es demasiado débil';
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
            <h4 className="mb-4 text-center">Registro de usuario</h4>

            {alert.show && (
              <div className={`alert alert-${alert.type}`} role="alert">
                {alert.message}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3 g-lg-4">
                <div className="col-12 col-lg-6">
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label small">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      value={formData.name}
                      onChange={handleChange}
                      maxLength="100"
                      required
                      disabled={loading}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="nacimiento" className="form-label">
                      Fecha de nacimiento
                    </label>
                    <input
                      type="date"
                      id="nacimiento"
                      name="nacimiento"
                      className={`form-control ${errors.nacimiento ? 'is-invalid' : ''}`}
                      value={formData.nacimiento}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                    {errors.nacimiento && (
                      <div className="invalid-feedback">{errors.nacimiento}</div>
                    )}
                  </div>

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
                    <label htmlFor="emailConfirm" className="form-label small">
                      Confirmar correo
                    </label>
                    <input
                      type="email"
                      id="emailConfirm"
                      name="emailConfirm"
                      className={`form-control ${errors.emailConfirm ? 'is-invalid' : ''}`}
                      value={formData.emailConfirm}
                      onChange={handleChange}
                      maxLength="100"
                      required
                      disabled={loading}
                    />
                    {errors.emailConfirm && (
                      <div className="invalid-feedback">{errors.emailConfirm}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label small">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+56 9 1234 5678"
                      disabled={loading}
                    />
                    {errors.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>
                </div>

                <div className="col-12 col-lg-6">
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

                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label small text-uppercase">
                      Confirmar contraseña
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      minLength="4"
                      maxLength="10"
                      required
                      disabled={loading}
                    />
                    {errors.confirmPassword && (
                      <div className="invalid-feedback">{errors.confirmPassword}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="codigo" className="form-label">
                      Código de descuento
                    </label>
                    <input
                      type="text"
                      id="codigo"
                      name="codigo"
                      className="form-control"
                      value={formData.codigo}
                      onChange={handleChange}
                      placeholder="Ingresa tu código"
                      disabled={loading}
                    />
                  </div>

                  <div className="row">
                    <div className="col-12 col-md-6 mb-3">
                      <label htmlFor="region" className="form-label small">
                        Región
                      </label>
                      <select
                        id="region"
                        name="region"
                        className={`form-select ${errors.region ? 'is-invalid' : ''}`}
                        value={formData.region}
                        onChange={handleChange}
                        required
                        disabled={loading}
                      >
                        <option value="">-- Seleccione la región --</option>
                        <option value="Arica y Parinacota">Arica y Parinacota</option>
                        <option value="Tarapacá">Tarapacá</option>
                        <option value="Antofagasta">Antofagasta</option>
                        <option value="Atacama">Atacama</option>
                        <option value="Coquimbo">Coquimbo</option>
                        <option value="Valparaíso">Valparaíso</option>
                        <option value="Metropolitana">Metropolitana</option>
                        <option value="O'Higgins">O'Higgins</option>
                        <option value="Maule">Maule</option>
                        <option value="Ñuble">Ñuble</option>
                        <option value="Biobío">Biobío</option>
                        <option value="Araucanía">Araucanía</option>
                        <option value="Los Ríos">Los Ríos</option>
                        <option value="Los Lagos">Los Lagos</option>
                        <option value="Aysén">Aysén</option>
                        <option value="Magallanes">Magallanes</option>
                      </select>
                      {errors.region && (
                        <div className="invalid-feedback">{errors.region}</div>
                      )}
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      <label htmlFor="comuna" className="form-label small">
                        Comuna
                      </label>
                      <select
                        id="comuna"
                        name="comuna"
                        className={`form-select ${errors.comuna ? 'is-invalid' : ''}`}
                        value={formData.comuna}
                        onChange={handleChange}
                        required
                        disabled={!formData.region || loading}
                      >
                        <option value="">-- Seleccione la comuna --</option>
                        {formData.region === "Metropolitana" && (
                          <>
                            <option value="Santiago">Santiago</option>
                            <option value="Providencia">Providencia</option>
                            <option value="Las Condes">Las Condes</option>
                            <option value="Ñuñoa">Ñuñoa</option>
                            <option value="Vitacura">Vitacura</option>
                            <option value="Lo Barnechea">Lo Barnechea</option>
                          </>
                        )}
                        {formData.region === "Valparaíso" && (
                          <>
                            <option value="Valparaíso">Valparaíso</option>
                            <option value="Viña del Mar">Viña del Mar</option>
                            <option value="Quilpué">Quilpué</option>
                            <option value="Villa Alemana">Villa Alemana</option>
                          </>
                        )}
                      </select>
                      {errors.comuna && (
                        <div className="invalid-feedback">{errors.comuna}</div>
                      )}
                    </div>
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
                      "Registrar"
                    )}
                  </button>
                </div>
                <p className="text-center mt-3 mb-0 small">
                  ¿Ya tienes una cuenta?{' '}
                  <Link to="/login" className="link-choco">
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default FormUsuario;
