import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import { Lock } from 'lucide-react';
import '../styles/Login.css';

const Login = () => {
  const [credentials, setCredentials] = useState({ user: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(credentials);
      if (data.success) {
        localStorage.setItem('token', data.token);
        navigate('/admin');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container page-transition">
      <div className="login-visual">
        
      </div>
      
      <div className="login-form-wrapper">
        <div className="login-glass-card">
          <div className="login-header">
            <h2 className="login-title">Bienvenido a la Casa del Tequila</h2>
            <p className="login-subtitle">Ingresa tus credenciales para administrar el sistema</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="premium-input-group">
              <label>Usuario</label>
              <input 
                type="text" 
                name="user" 
                className="premium-input" 
                value={credentials.user} 
                onChange={handleChange} 
                required 
                placeholder="Ingresa tu usuario"
              />
            </div>
            
            <div className="premium-input-group">
              <label>Contraseña</label>
              <input 
                type="password" 
                name="password" 
                className="premium-input" 
                value={credentials.password} 
                onChange={handleChange} 
                required 
                placeholder="••••••••"
              />
            </div>
            
            <div className="login-btn-container">
              <button type="submit" className="btn-amber btn-full">
                Ingresar al Portal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
