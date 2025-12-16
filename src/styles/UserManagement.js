import styled from 'styled-components';

export const UserManagementStyled = styled.div`
  .management-container {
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
    margin-bottom: 40px;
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

  .controls {
    display: flex;
    gap: 20px;
    margin-bottom: 30px;
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
  }

  .search-box {
    flex: 1;
  }

  .search-input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #cbccc6;
    border-radius: 12px;
    font-size: 16px;
    background: white;
    color: #51b6ab;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .search-input:focus {
    border-color: #4399c5;
  }

  .filter-select {
    padding: 12px 16px;
    border: 2px solid #cbccc6;
    border-radius: 12px;
    background: white;
    color: #51b6ab;
    font-weight: 500;
    outline: none;
    cursor: pointer;
    transition: border-color 0.3s ease;
  }

  .filter-select:focus {
    border-color: #4399c5;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
  }

  .stat-card {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    padding: 25px;
    text-align: center;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
  }

  .stat-number {
    font-size: 2.5rem;
    font-weight: 800;
    color: #51b6ab;
    margin-bottom: 5px;
  }

  .stat-label {
    font-size: 1rem;
    color: #cbccc6;
    font-weight: 500;
  }

  .users-table {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
    max-width: 1200px;
    margin: 0 auto;
  }

  .table-header {
    display: grid;
    grid-template-columns: 2fr 2fr 1fr 1fr 2fr;
    background: #51b6ab;
    color: white;
    font-weight: 600;
    padding: 20px;
  }

  .header-cell {
    padding: 0 10px;
  }

  .table-row {
    display: grid;
    grid-template-columns: 2fr 2fr 1fr 1fr 2fr;
    padding: 20px;
    border-bottom: 1px solid #e8ddaf;
    transition: background-color 0.3s ease;
  }

  .table-row:hover {
    background: rgba(81, 182, 171, 0.05);
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .cell {
    padding: 0 10px;
    display: flex;
    align-items: center;
    color: #51b6ab;
  }

  .user-cell {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: linear-gradient(135deg, #51b6ab, #4399c5);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1.2rem;
  }

  .user-name {
    font-weight: 600;
    color: #51b6ab;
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

  .actions-cell {
    gap: 10px;
  }

  .role-select {
    padding: 6px 10px;
    border: 2px solid #cbccc6;
    border-radius: 8px;
    background: white;
    color: #51b6ab;
    font-size: 0.9rem;
    outline: none;
    cursor: pointer;
  }

  .delete-btn {
    padding: 6px 12px;
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .delete-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
  }

  .no-users {
    text-align: center;
    padding: 60px 20px;
    color: #cbccc6;
    font-size: 1.1rem;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    max-width: 1200px;
    margin: 0 auto;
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

    .controls {
      flex-direction: column;
    }

    .table-header,
    .table-row {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .header-cell,
    .cell {
      padding: 5px 0;
    }

    .actions-cell {
      flex-direction: column;
      align-items: flex-start;
    }

    .management-container {
      padding: 100px 15px 20px;
    }
  }
`;