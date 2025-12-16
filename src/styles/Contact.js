import styled from 'styled-components';

export const ContactStyled = styled.div`
  .contact-container {
    min-height: 100vh;
    background: linear-gradient(rgba(30, 41, 59, 0.3), rgba(59, 130, 246, 0.3)), url('https://www.joinprofitness.com/public/assets/img/profitness/pro-package/contact-us.webp');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    animation: fadeIn 0.5s ease-in;
  }

  .hero-section {
    text-align: center;
    padding: 6rem 2rem 4rem;
  }

  .title {
    font-size: 4rem;
    font-weight: 800;
    color: white;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    background: linear-gradient(135deg, #3b82f6, #60a5fa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    font-size: 1.3rem;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 500;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .main-section {
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem 4rem;
    gap: 4rem;
    align-items: center;
  }

  .contact-form {
    flex: 1;
    background-color: rgba(30, 41, 59, 0.3);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 20px;
    padding: 3rem;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
  }

  .form-title {
    font-size: 2rem;
    font-weight: 800;
    color: white;
    margin-bottom: 2rem;
    text-align: center;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .form-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .form-input {
    flex: 1;
    padding: 1rem;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 1rem;
    outline: none;
    transition: all 0.3s ease;
    background: #f8fafc;
  }

  .form-input:focus {
    border-color: #3b82f6;
    background: white;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .full-width {
    width: 100%;
    margin-bottom: 1.5rem;
    padding: 1rem;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 1rem;
    outline: none;
    transition: all 0.3s ease;
    background: #f8fafc;
  }

  .full-width:focus {
    border-color: #3b82f6;
    background: white;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }



  .submit-btn {
    width: 100%;
    padding: 1rem 2rem;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
  }

  .image-section {
    flex: 1;
  }

  .gym-image {
    width: 100%;
    height: 400px;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
    transition: transform 0.3s ease;
  }

  .gym-image:hover {
    transform: scale(1.02);
  }

  .contact-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem 4rem;
  }

  .contact-card {
    background-color: rgba(30, 41, 59, 0.3);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 16px;
    padding: 2rem;
    text-align: center;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
  }

  .contact-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }

  .card-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
  }

  .card-icon i {
    font-size: 2rem;
    color: white;
  }

  .card-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .card-text {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.6;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    .hero-section {
      padding: 4rem 1rem 2rem;
    }

    .title {
      font-size: 2.5rem;
    }

    .subtitle {
      font-size: 1.1rem;
    }

    .main-section {
      flex-direction: column;
      padding: 0 1rem 2rem;
      gap: 2rem;
    }

    .contact-form {
      padding: 2rem;
    }

    .form-row {
      flex-direction: column;
    }

    .section-title {
      font-size: 2rem;
    }

    .gym-image {
      height: 300px;
    }

    .contact-grid {
      grid-template-columns: 1fr;
      padding: 0 1rem 2rem;
      gap: 1.5rem;
    }

    .contact-card {
      padding: 1.5rem;
    }
  }

  @media (max-width: 480px) {
    .title {
      font-size: 2rem;
    }

    .section-title {
      font-size: 1.8rem;
    }

    .contact-form {
      padding: 1.5rem;
    }

    .gym-image {
      height: 250px;
    }
  }
`;