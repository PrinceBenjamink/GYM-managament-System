import styled from 'styled-components';

export const NavbarStyled = styled.nav`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(59, 130, 246, 0.2);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  .logo {
    font-size: 1.8rem;
    font-weight: 800;
    text-decoration: none;
    background: linear-gradient(135deg, #1e293b, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: flex;
    align-items: center;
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
    color: #1e293b;
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 500;
    padding: 0.75rem 1.5rem;
    border-radius: 12px;
    border: 1px solid transparent;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-link:hover {
    color: #3b82f6;
    border: 1px solid rgba(59, 130, 246, 0.3);
    background: rgba(59, 130, 246, 0.1);
  }

  .nav-link.active {
    color: #3b82f6;
    background: rgba(59, 130, 246, 0.15);
    border: 1px solid rgba(59, 130, 246, 0.4);
    box-shadow: 0 0 25px rgba(59, 130, 246, 0.3);
  }

  .mobile-menu-button {
    background: transparent;
    border: 1px solid rgba(59, 130, 246, 0.3);
    color: #3b82f6;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 8px;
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
    background: #3b82f6;
    border-radius: 2px;
    transition: all 0.3s ease;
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

  .theme-toggle {
    background: rgba(59, 130, 246, 0.1);
    border: 1px solid rgba(59, 130, 246, 0.3);
    color: #3b82f6;
    padding: 0.75rem;
    border-radius: 12px;
    cursor: pointer;
    font-size: 1.2rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .theme-toggle:hover {
    background: rgba(59, 130, 246, 0.2);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
    transform: scale(1.1) rotate(180deg);
  }

  @media (max-width: 1170px) {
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
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(20px);
      flex-direction: column;
      padding: 1rem;
      border-top: 1px solid rgba(59, 130, 246, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .nav-links.mobile-open {
      display: flex;
    }

    .nav-link {
      width: 100%;
      text-align: center;
      padding: 1rem;
      margin: 0.25rem 0;
      opacity: 0;
      transform: translateX(-20px);
      animation: slideInStagger 0.4s ease-out forwards;
    }

    .nav-link:nth-child(1) { animation-delay: 0.1s; }
    .nav-link:nth-child(2) { animation-delay: 0.2s; }
    .nav-link:nth-child(3) { animation-delay: 0.3s; }
    .nav-link:nth-child(4) { animation-delay: 0.4s; }
    .nav-link:nth-child(5) { animation-delay: 0.5s; }
    .nav-link:nth-child(6) { animation-delay: 0.6s; }
    .nav-link:nth-child(7) { animation-delay: 0.7s; }

    .theme-toggle {
      animation-delay: 0.8s;
    }
  }

  @media (max-width: 480px) {
    padding: 0.5rem;

    .logo {
      font-size: 1.2rem;
    }

    .nav-link {
      font-size: 0.9rem;
      padding: 0.8rem;
    }
  }

  @keyframes slideInStagger {
    0% {
      opacity: 0;
      transform: translateX(-20px);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;

export const navbarStyles = {
  hamburgerLine: {
    width: '20px',
    height: '2px',
    background: '#3b82f6',
    borderRadius: '2px',
    transition: 'all 0.3s ease'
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