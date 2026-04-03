import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

interface NavbarProps {
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Início' },
    { path: '/noticias', label: 'Notícias' },
    { path: '/personagens', label: 'Personagens' },
    { path: '/galeria', label: 'Galeria' },
    { path: '/forum', label: 'Fórum' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar ${className}`}>
      <nav>
        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        
        <ul className={`nav-left ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={location.pathname === item.path ? 'active' : ''}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="nav-right">
          <li>
            <Link to="/login" className="btn-outline">
              Login
            </Link>
          </li>
          <li>
            <Link to="/cadastro" className="btn-solid">
              Cadastro
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
