import styled from 'styled-components';

export const FooterStyled = styled.footer`
  .footer-container {
    background: #1e293b;
    color: white;
    padding: 60px 20px 20px;
  }

  .footer-content {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 40px;
    margin-bottom: 40px;
  }

  .footer-section {
    display: flex;
    flex-direction: column;
  }

  .footer-title {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 15px;
    background: linear-gradient(135deg, #3b82f6, #60a5fa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .footer-description {
    font-size: 1rem;
    line-height: 1.6;
    color: #cbd5e1;
    margin-bottom: 20px;
  }

  .social-links {
    display: flex;
    gap: 15px;
  }

  .social-link {
    display: inline-block;
    width: 40px;
    height: 40px;
    background: rgba(59, 130, 246, 0.1);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 8px;
    text-align: center;
    line-height: 38px;
    font-size: 1.2rem;
    color: #3b82f6;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .social-link:hover {
    background: #3b82f6;
    color: white;
    transform: translateY(-2px);
  }

  .section-title {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 20px;
    color: white;
  }

  .footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .footer-links li {
    margin-bottom: 12px;
  }

  .footer-links a {
    color: #cbd5e1;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.3s ease;
  }

  .footer-links a:hover {
    color: #3b82f6;
  }

  .contact-info p {
    color: #cbd5e1;
    font-size: 0.95rem;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .footer-bottom {
    max-width: 1200px;
    margin: 0 auto;
    padding-top: 30px;
    border-top: 1px solid #334155;
    text-align: center;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #94a3b8;
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    .footer-content {
      grid-template-columns: 1fr;
      gap: 30px;
    }

    .footer-bottom {
      flex-direction: column;
      gap: 10px;
    }

    .footer-container {
      padding: 40px 20px 20px;
    }
  }

  @media (max-width: 992px) and (min-width: 769px) {
    .footer-content {
      grid-template-columns: 1fr 1fr;
      gap: 30px;
    }
  }
`;