import styled from 'styled-components';

export const AdminPanelStyled = styled.div`
  .admin-container {
    min-height: 100vh;
    background: linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.95)), url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    padding: 100px 20px 20px;
    animation: fadeIn 0.5s ease-in;
  }

  .header {
    text-align: center;
    margin-bottom: 50px;
  }

  .title {
    font-size: 3.8rem;
    font-weight: 800;
    color: #51b6ab;
    margin-bottom: 10px;
  }

  .subtitle {
    font-size: 1.2rem;
    color: #cbccc6;
  }

  .error-message {
    background: #fef2f2;
    color: #ef4444;
    padding: 15px;
    border-radius: 12px;
    margin-bottom: 30px;
    text-align: center;
    border: 1px solid #fecaca;
  }

  .users-section {
    max-width: 1200px;
    margin: 0 auto;
  }

  .section-title {
    font-size: 2rem;
    font-weight: 700;
    color: #51b6ab;
    margin-bottom: 30px;
  }

  .users-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 25px;
  }

  .user-card {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    padding: 25px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }

  .user-card:hover {
    transform: translateY(-5px);
  }

  .user-info {
    margin-bottom: 20px;
  }

  .user-name {
    font-size: 1.3rem;
    font-weight: 700;
    color: #51b6ab;
    margin-bottom: 5px;
  }

  .user-email {
    color: #cbccc6;
    margin-bottom: 10px;
  }

  .role-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .role-badge.user {
    background: #e8ddaf;
    color: #51b6ab;
  }

  .role-badge.admin {
    background: #4399c5;
    color: white;
  }

  .user-actions {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .role-select {
    flex: 1;
    padding: 8px 12px;
    border: 2px solid #cbccc6;
    border-radius: 8px;
    background: white;
    color: #51b6ab;
    font-weight: 500;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .role-select:focus {
    border-color: #4399c5;
  }

  .delete-btn {
    padding: 8px 16px;
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
  }

  .delete-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
  }

  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-size: 1.2rem;
    color: #51b6ab;
    font-weight: 600;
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
    .title {
      font-size: 2.5rem;
    }

    .users-grid {
      grid-template-columns: 1fr;
    }

    .admin-container {
      padding: 100px 15px 20px;
    }
  }
`;