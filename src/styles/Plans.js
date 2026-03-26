import styled from 'styled-components';

export const PlansStyled = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  color: white;
  padding: 32px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="%23334155" stroke-width="0.5" opacity="0.3"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
    opacity: 0.1;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  .header {
    text-align: center;
    margin-bottom: 32px;
  }

  .title {
    font-size: 2.5rem;
    margin-bottom: 8px;
    font-weight: 800;
    background: linear-gradient(135deg, #00ffff, #0080ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
    animation: glow 2s ease-in-out infinite alternate;
  }

  @keyframes glow {
    from {
      text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
    }
    to {
      text-shadow: 0 0 30px rgba(0, 255, 255, 0.8), 0 0 40px rgba(0, 128, 255, 0.6);
    }
  }

  .description {
    font-size: 1.1rem;
    margin-bottom: 32px;
    opacity: 0.8;
  }

  .add-button {
    padding: 12px 24px;
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin-bottom: 24px;
    font-size: 1rem;
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .add-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }

  .loading {
    text-align: center;
    padding: 2rem;
    font-size: 1.2rem;
  }

  .plans-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 24px;
  }

  .plan-card {
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(59, 130, 246, 0.1);
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    color: #1e293b;
  }

  .plan-card:hover {
    transform: translateY(-10px) scale(1.1);
    box-shadow: 0 8px 30px rgba(59, 130, 246, 0.3);
    background: rgba(255, 255, 255, 0.98);
    border-color: rgba(59, 130, 246, 0.3);
  }

  .plan-name {
    font-size: 1.5rem;
    margin-bottom: 8px;
    font-weight: 700;
    color: #1e293b;
    transition: all 0.3s ease;
  }

  .plan-price {
    font-size: 2rem;
    font-weight: bold;
    color: #3b82f6;
    margin-bottom: 16px;
  }

  .features-list {
    list-style: none;
    padding: 0;
    margin-bottom: 24px;
  }

  .feature-item {
    padding: 8px 0;
    border-bottom: 1px solid #e2e8f0;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .feature-item:before {
    content: '✓';
    color: #10b981;
    // color: #b91010;
    font-weight: bold;
  }

  .action-buttons {
    display: flex;
    gap: 8px;
  }

  .edit-button, .delete-button, .join-button {
    padding: 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    text-align: center;
    transition: all 0.3s ease;
  }

  .edit-button {
    flex: 1;
    background-color: #3b82f6;
    color: white;
  }

  .edit-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }

  .delete-button {
    background-color: #ef4444;
    color: white;
  }

  .delete-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(239, 68, 68, 0.4);
    background: linear-gradient(135deg, #dc2626, #b91c1c);
  }

  .join-button {
    width: 100%;
    background-color: #3b82f6;
    color: white;
    display: block;
  }

  .join-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }

  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
  }

  .modal-content {
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(59, 130, 246, 0.3);
    padding: 32px;
    border-radius: 12px;
    width: 100%;
    max-width: 500px;
    max-height: 80vh;
    overflow: auto;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
  }

  .modal-title {
    margin-bottom: 20px;
    font-size: 1.5rem;
    font-weight: 700;
    color: #1e293b;
  }

  .form-input {
    width: 100%;
    padding: 12px;
    margin-bottom: 16px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background-color: #ffffff;
    color: #1e293b;
    font-size: 1rem;
  }

  .form-input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .features-section {
    margin-bottom: 16px;
  }

  .features-label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #1e293b;
  }

  .feature-input-group {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }

  .feature-input {
    flex: 1;
    padding: 8px;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    background-color: #ffffff;
    color: #1e293b;
  }

  .remove-feature-button {
    padding: 8px;
    background-color: #ef4444;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .add-feature-button {
    padding: 8px 16px;
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .modal-buttons {
    display: flex;
    gap: 12px;
  }

  .save-button, .cancel-button {
    flex: 1;
    padding: 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
  }

  .save-button {
    background-color: #10b981;
    color: white;
  }

  .cancel-button {
    background-color: #6b7280;
    color: white;
  }

  /* Responsive Design */
  @media (max-width: 1024px) {
    padding: 24px;
    
    .title {
      font-size: 2.2rem;
    }
    
    .plans-grid {
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
    }
  }

  @media (max-width: 768px) {
    padding: 16px;
    
    .title {
      font-size: 2rem;
    }
    
    .description {
      font-size: 1rem;
    }
    
    .plans-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    
    .plan-card {
      padding: 20px;
    }
    
    .plan-name {
      font-size: 1.3rem;
    }
    
    .plan-price {
      font-size: 1.8rem;
    }
    
    .modal-content {
      padding: 24px;
      margin: 10px;
    }
    
    .modal-buttons {
      flex-direction: column;
    }
  }

  @media (max-width: 480px) {
    padding: 12px;
    
    .title {
      font-size: 1.8rem;
    }
    
    .add-button {
      width: 100%;
      margin-bottom: 20px;
    }
    
    .plan-card {
      padding: 16px;
    }
    
    .plan-name {
      font-size: 1.2rem;
    }
    
    .plan-price {
      font-size: 1.6rem;
    }
    
    .action-buttons {
      flex-direction: column;
    }
    
    .edit-button, .delete-button {
      width: 100%;
    }
    
    .modal-content {
      padding: 20px;
      margin: 5px;
    }
    
    .feature-input-group {
      flex-direction: column;
    }
    
    .remove-feature-button {
      width: 100%;
      margin-top: 4px;
    }
  }

  @media (max-width: 360px) {
    padding: 8px;
    
    .title {
      font-size: 1.6rem;
    }
    
    .plan-card {
      padding: 12px;
    }
    
    .modal-content {
      padding: 16px;
    }
  }
`;