import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, UserCircle } from 'lucide-react';
import '../../styles/Navbar.css';
import logo from '../../assets/Logo Empresa.jpeg';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const isHome = location.pathname === '/';

  return (
    <nav className={`navbar glass-panel ${isHome ? 'navbar-transparent' : ''}`}>
      <div className="container navbar-content">
        <Link to="/" className="nav-brand">
          <img src={logo} alt="Herencia Ágave & Ámbar" className="nav-logo" />
          <span className="nav-title">La Casa del Tequila</span>
        </Link>
        <div className="nav-links">
          {token ? (
            <div className="nav-user-actions">
              {location.pathname !== '/admin' && (
                <Link to="/admin" className="btn-amber">
                  <UserCircle size={18} /> Panel del Administrador
                </Link>
              )}
              <button onClick={handleLogout} className="btn-ghost">
                <LogOut size={18} /> Salir
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-amber">
              Iniciar Sesión
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
