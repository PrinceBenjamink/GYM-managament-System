import styled from 'styled-components';

export const UserManagementStyled = styled.div`
  .management-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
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
    color: #1e293b;
    margin-bottom: 10px;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .title:hover {
    transform: scale(1.02);
    color: #3b82f6;
  }

  .subtitle {
    font-size: 1.2rem;
    color: #64748b;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .subtitle:hover {
    color: #3b82f6;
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
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 16px;
    background: white;
    color: #1e293b;
    outline: none;
    transition: all 0.3s ease;
  }

  .search-input:hover {
    border-color: #3b82f6;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  }

  .search-input:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .filter-select {
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    background: white;
    color: #1e293b;
    font-weight: 500;
    outline: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .filter-select:hover {
    border-color: #3b82f6;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  }

  .filter-select:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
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
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .stat-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
  }

  .stat-card:hover .stat-number {
    color: #3b82f6;
    text-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
  }

  .stat-number {
    font-size: 2.5rem;
    font-weight: 800;
    color: #1e293b;
    margin-bottom: 5px;
    transition: all 0.3s ease;
  }

  .stat-label {
    font-size: 1rem;
    color: #64748b;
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
    transition: all 0.4s ease;
  }

  .users-table:hover {
    transform: translateY(-5px);
    box-shadow: 0 35px 70px rgba(0, 0, 0, 0.15), 0 0 30px rgba(59, 130, 246, 0.2);
    border-color: rgba(59, 130, 246, 0.4);
  }

  .table-header {
    display: grid;
    grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
    background: #3b82f6;
    color: white;
    font-weight: 600;
    padding: 20px;
  }

  .header-cell {
    padding: 0 10px;
  }

  .table-row {
    display: grid;
    grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
    padding: 20px;
    border-bottom: 1px solid #e8ddaf;
    transition: background-color 0.3s ease;
  }

  .table-row:hover {
    background: rgba(59, 130, 246, 0.05);
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .cell {
    padding: 0 10px;
    display: flex;
    align-items: center;
    color: #1e293b;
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
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1.2rem;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .user-avatar:hover {
    transform: scale(1.2) rotate(360deg);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
  }

  .user-name {
    font-weight: 600;
    color: #1e293b;
  }

  .role-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .role-badge:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }

  .role-badge.user {
    background: #f0f9ff;
    color: #0369a1;
  }

  .role-badge.admin {
    background: #3b82f6;
    color: white;
  }

  .actions-cell {
    gap: 10px;
  }

  .role-select {
    padding: 6px 10px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    background: white;
    color: #1e293b;
    font-size: 0.9rem;
    outline: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .role-select:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 8px rgba(59, 130, 246, 0.15);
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
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 8px 25px rgba(239, 68, 68, 0.4);
    background: linear-gradient(135deg, #dc2626, #b91c1c);
  }

  .no-users {
    text-align: center;
    padding: 60px 20px;
    color: #64748b;
    font-size: 1.1rem;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    max-width: 1200px;
    margin: 0 auto;
    transition: all 0.3s ease;
  }

  .no-users:hover {
    border-color: rgba(59, 130, 246, 0.3);
  }

  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-size: 1.2rem;
    color: #64748b;
    font-weight: 600;
  }

  .messages-section {
    margin-top: 60px;
  }

  .messages-table {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
    max-width: 1200px;
    margin: 0 auto;
    transition: all 0.4s ease;
  }

  .messages-table:hover {
    transform: translateY(-5px);
    box-shadow: 0 35px 70px rgba(0, 0, 0, 0.15), 0 0 30px rgba(59, 130, 246, 0.2);
    border-color: rgba(59, 130, 246, 0.4);
  }

  .no-messages {
    text-align: center;
    padding: 40px 20px;
    color: #64748b;
    font-size: 1rem;
  }

  .status-badge.unread {
    background: #fef3c7;
    color: #92400e;
  }

  .status-badge.read {
    background: #dbeafe;
    color: #1e40af;
  }

  .status-badge.replied {
    background: #dcfce7;
    color: #166534;
  }

  .table-row.clickable {
    cursor: pointer;
  }

  .table-row.clickable:hover {
    background: rgba(59, 130, 246, 0.1);
    transform: translateX(5px);
  }

  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .modal-content {
    background: white;
    border-radius: 20px;
    padding: 30px;
    max-width: 600px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 15px;
  }

  .modal-header h3 {
    color: #1e293b;
    margin: 0;
    font-size: 1.5rem;
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: #64748b;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .close-btn:hover {
    color: #ef4444;
  }

  .modal-body p {
    margin-bottom: 10px;
    color: #1e293b;
  }

  .message-content {
    margin-top: 20px;
    padding: 15px;
    background: #f8fafc;
    border-radius: 8px;
    border-left: 4px solid #3b82f6;
  }

  .message-content p {
    margin-top: 10px;
    line-height: 1.6;
    white-space: pre-wrap;
    color: #1e293b;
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

    .table-header {
      display: none;
    }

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