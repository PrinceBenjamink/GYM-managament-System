import styled from 'styled-components';

export const NavbarStyled = styled.nav`
  background: #000000;
  border-bottom: 1px solid #00ffff;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);

  .logo {
    font-size: 1.8rem;
    font-weight: 700;
    text-decoration: none;
    color: #00ffff;
    display: flex;
    align-items: center;
    text-shadow: 0 0 10px #00ffff;
    font-family: 'Courier New', monospace;
  }

  .logo span {
    color: #3b82f6 !important;
    text-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
  }

  .nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
    margin: 0;
    padding: 0;
    align-items: center;
  }

  .nav-link {
    color: #ffffff;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border: 1px solid transparent;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-family: 'Courier New', monospace;
  }

  .nav-link:hover {
    color: #00ffff;
    border-color: #00ffff;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
    text-shadow: 0 0 5px #00ffff;
  }

  .nav-link.active {
    color: #00ffff;
    border-color: #00ffff;
    box-shadow: 0 0 15px rgba(0, 255, 255, 0.7);
    text-shadow: 0 0 8px #00ffff;
  }

  .mobile-menu-button {
    background: transparent;
    border: 1px solid #00ffff;
    border-radius: 8px;
    color: #00ffff;
    cursor: pointer;
    padding: 0.5rem;
    width: 40px;
    height: 40px;
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 4px;
  }

  .hamburger-line {
    width: 20px;
    height: 2px;
    background: #00ffff;
    transition: all 0.3s ease;
    box-shadow: 0 0 5px #00ffff;
  }

  .hamburger-line.open-1 {
    transform: rotate(45deg) translateY(6px);
  }

  .hamburger-line.open-2 {
    opacity: 0;
  }

  .hamburger-line.open-3 {
    transform: rotate(-45deg) translateY(-6px);
  }

  @media (max-width: 1438px) {
    padding: 0.8rem 1rem;

    .mobile-menu-button {
      display: flex;
    }

    .nav-links {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: #000000;
      flex-direction: column;
      padding: 1rem;
      border-top: 1px solid #00ffff;
      box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
    }

    .nav-links.mobile-open {
      display: flex;
    }

    .nav-link {
      width: 100%;
      text-align: center;
      padding: 1rem;
      margin: 0.2rem 0;
    }
  }

  @media (max-width: 480px) {
    padding: 0.5rem;

    .logo {
      font-size: 1.4rem;
    }
  }
`;

export const navbarStyles = {
  hamburgerLine: {
    width: '20px',
    height: '2px',
    background: '#00ffff',
    transition: 'all 0.3s ease',
    boxShadow: '0 0 5px #00ffff'
  },
  hamburgerLineOpen1: {
    transform: 'rotate(45deg) translateY(6px)'
  },
  hamburgerLineOpen2: {
    opacity: 0
  },
  hamburgerLineOpen3: {
    transform: 'rotate(-45deg) translateY(-6px)'
  }
};

