import styled from 'styled-components';

export const LoginStyled = styled.div`
  .container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(rgba(30, 41, 59, 0.3), rgba(59, 130, 246, 0.3)), url('https://images.unsplash.com/photo-1580261450046-d0a30080dc9b?w=1920&h=1080&fit=crop');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    padding: 2rem;
    animation: fadeIn 0.5s ease-in;
  }

  .form-container {
    background-color: rgba(30, 41, 59, 0.3);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(59, 130, 246, 0.3);
    padding: 3rem;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
    width: 100%;
    max-width: 420px;
  }

  .title {
    font-size: 2.2rem;
    margin-bottom: 2rem;
    text-align: center;
    color: white;
    font-weight: 800;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .label {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 600;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .input {
    padding: 1rem;
    font-size: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    outline: none;
    transition: all 0.3s ease;
    background: white;
    color: #1e293b;
  }

  .input::placeholder {
    color: #94a3b8;
  }

  .input:focus {
    border-color: #3b82f6;
    background: white;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
  }

  .button {
    padding: 1rem;
    font-size: 1.1rem;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 700;
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .button:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 15px 35px rgba(59, 130, 246, 0.4);
  }

  .button:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  .error {
    color: #ef4444;
    font-size: 0.9rem;
    text-align: center;
    background: #fef2f2;
    padding: 0.75rem;
    border-radius: 6px;
    border: 1px solid #fecaca;
  }

  .success {
    color: #10b981;
    font-size: 0.9rem;
    text-align: center;
    background: #f0fdf4;
    padding: 0.75rem;
    border-radius: 6px;
    border: 1px solid #bbf7d0;
  }

  .link {
    text-align: center;
    margin-top: 1.5rem;
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.9rem;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .link-text {
    color: #3b82f6;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .link-text:hover {
    color: #2563eb;
    text-decoration: underline;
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

  @media (max-width: 480px) {
    .container {
      padding: 1rem;
    }

    .form-container {
      padding: 2rem;
    }

    .title {
      font-size: 1.8rem;
    }
  }
`;