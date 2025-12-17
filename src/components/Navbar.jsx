import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { NavbarStyled, navbarStyles } from '../styles/Navbar.js';
import Logo from './Logo.jsx';

const Navbar = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Listen for storage changes (login/logout)
    const handleStorageChange = () => {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      } else {
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener('userUpdate', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userUpdate', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <NavbarStyled>
      <Link to="/" className="logo">
        <Logo size={40} />
      </Link>
      
      <button
        className="mobile-menu-button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <div 
          className={`hamburger-line ${mobileMenuOpen ? 'open-1' : ''}`}
        ></div>
        <div 
          className={`hamburger-line ${mobileMenuOpen ? 'open-2' : ''}`}
        ></div>
        <div 
          className={`hamburger-line ${mobileMenuOpen ? 'open-3' : ''}`}
        ></div>
      </button>

      <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <li>
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
        </li>
        <li>
          <Link
            to="/plans"
            className={`nav-link ${isActive('/plans') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Plans
          </Link>
        </li>
        
        {!user ? (
          <>
            <li>
              <Link
                to="/login"
                className={`nav-link ${isActive('/login') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/register"
                className={`nav-link ${isActive('/register') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link
                to="/dashboard"
                className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Profile
              </Link>
            </li>
            
            <li>
              <Link
                to="/workout"
                className={`nav-link ${isActive('/workout') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Workouts
              </Link>
            </li>
            

            
            {user.role === 'admin' && (
              <>
                <li>
                  <Link
                    to="/user-management"
                    className={`nav-link ${isActive('/user-management') ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Manage Users
                  </Link>
                </li>
                <li>
                  <Link
                    to="/attendance"
                    className={`nav-link ${isActive('/attendance') ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Attendance
                  </Link>
                </li>
              </>
            )}
            
            <li>
              <button
                onClick={() => {
                  localStorage.removeItem('user');
                  setUser(null);
                  setMobileMenuOpen(false);
                  // Dispatch custom event to update Navbar
                  window.dispatchEvent(new Event('userUpdate'));
                  window.location.href = '/';
                }}
                className="nav-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Logout
              </button>
            </li>
          </>
        )}

      </ul>
    </NavbarStyled>
  );
};

export default Navbar;