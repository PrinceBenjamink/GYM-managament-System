import styled from 'styled-components';

export const AttendanceStyled = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: 100px 20px 20px;
  animation: fadeIn 0.5s ease-in;

  .header {
    text-align: center;
    margin-bottom: 40px;
  }

  .title {
    font-size: 3.5rem;
    font-weight: 800;
    color: #ffffff;
    margin-bottom: 10px;
    text-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .title:hover {
    transform: scale(1.05);
    text-shadow: 0 0 30px rgba(59, 130, 246, 1), 0 0 40px rgba(96, 165, 250, 0.8);
  }

  .subtitle {
    font-size: 1.2rem;
    color: #ffffff;
    text-shadow: 0 0 10px rgba(59, 130, 246, 0.6), 1px 1px 2px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .subtitle:hover {
    transform: scale(1.02);
    text-shadow: 0 0 15px rgba(59, 130, 246, 0.8), 0 0 25px rgba(96, 165, 250, 0.6);
  }

  .controls {
    display: flex;
    gap: 20px;
    margin-bottom: 30px;
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
    flex-wrap: wrap;
  }

  .date-input,
  .search-input {
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 1rem;
    background: white;
    color: #1e293b;
    outline: none;
    transition: all 0.3s ease;
    flex: 1;
    min-width: 200px;
  }

  .date-input:hover,
  .search-input:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(59, 130, 246, 0.2);
  }

  .date-input:focus,
  .search-input:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1), 0 8px 25px rgba(59, 130, 246, 0.3);
    transform: translateY(-3px);
  }

  .button {
    padding: 12px 24px;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .button.primary {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
  }

  .button.primary:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }

  .button.secondary {
    background: rgba(255, 255, 255, 0.9);
    color: #1e293b;
    border: 1px solid #e2e8f0;
  }

  .button.secondary:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    background: white;
  }

  .button.danger {
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
    box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
  }

  .button.danger:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 8px 25px rgba(239, 68, 68, 0.4);
    background: linear-gradient(135deg, #dc2626, #b91c1c);
  }

  .button.small {
    padding: 6px 12px;
    font-size: 0.875rem;
  }

  .stats-grid {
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
    transform: translateY(-10px) scale(1.05);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2), 0 0 25px rgba(59, 130, 246, 0.3);
  }

  .stat-value {
    font-size: 2.5rem;
    font-weight: 800;
    margin-bottom: 5px;
    transition: all 0.3s ease;
  }

  .stat-card.present .stat-value {
    color: #22c55e;
  }

  .stat-card.active .stat-value {
    color: #3b82f6;
  }

  .stat-card.absent .stat-value {
    color: #ef4444;
  }

  .stat-card.total .stat-value {
    color: #1e293b;
  }

  .stat-label {
    font-size: 1rem;
    color: #64748b;
    font-weight: 500;
  }

  .form-container {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 20px;
    padding: 30px;
    margin-bottom: 30px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
  }

  .form-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 20px;
  }

  .form-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
    margin-bottom: 20px;
  }

  .input {
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 1rem;
    background: white;
    color: #1e293b;
    outline: none;
    transition: all 0.3s ease;
  }

  .input:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .form-actions {
    display: flex;
    gap: 15px;
    justify-content: flex-end;
  }

  .attendance-table {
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
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    font-weight: 600;
    padding: 20px;
  }

  .header-cell {
    padding: 0 10px;
  }

  .table-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
    padding: 20px;
    border-bottom: 1px solid #e2e8f0;
    transition: all 0.3s ease;
  }

  .table-row:hover {
    background: rgba(59, 130, 246, 0.05);
  }

  .cell {
    padding: 0 10px;
    display: flex;
    align-items: center;
    color: #1e293b;
  }

  .member-cell {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .member-avatar {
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
  }

  .member-info {
    display: flex;
    flex-direction: column;
  }

  .member-name {
    font-weight: 600;
    color: #1e293b;
  }

  .member-id {
    font-size: 0.875rem;
    color: #64748b;
  }

  .status-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .status-badge.present {
    background: #dcfce7;
    color: #166534;
  }

  .status-badge.active {
    background: #dbeafe;
    color: #1e40af;
  }

  .status-badge.absent {
    background: #fee2e2;
    color: #991b1b;
  }

  .actions-cell {
    gap: 10px;
  }

  .empty-state {
    text-align: center;
    background: rgba(255, 255, 255, 0.9);
    padding: 60px 20px;
    border-radius: 20px;
    color: #64748b;
    max-width: 1200px;
    margin: 0 auto;
  }

  .empty-emoji {
    font-size: 3rem;
    margin-bottom: 20px;
  }

  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-size: 1.2rem;
    color: #ffffff;
    font-weight: 600;
    text-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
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

  @media (max-width: 1024px) {
    padding: 80px 15px 15px;

    .controls {
      flex-wrap: wrap;
      gap: 15px;
    }

    .date-input,
    .search-input {
      min-width: 180px;
    }

    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }

    .table-header,
    .table-row {
      grid-template-columns: 1.5fr 1fr 1fr 0.8fr 1fr;
      gap: 8px;
    }
  }

  @media (max-width: 768px) {
    padding: 70px 10px 10px;

    .title {
      font-size: 2.2rem;
    }

    .subtitle {
      font-size: 1rem;
    }

    .controls {
      flex-direction: column;
      gap: 12px;
    }

    .date-input,
    .search-input {
      min-width: auto;
      width: 100%;
    }

    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    .stat-card {
      padding: 20px 15px;
    }

    .stat-value {
      font-size: 2rem;
    }

    .form-container {
      padding: 20px 15px;
    }

    .form-row {
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .form-actions {
      flex-direction: column;
      gap: 10px;
    }

    .attendance-table {
      overflow-x: auto;
    }

    .table-header,
    .table-row {
      grid-template-columns: 1fr;
      gap: 8px;
      padding: 15px;
    }

    .header-cell,
    .cell {
      padding: 5px 0;
      text-align: left;
    }

    .member-cell {
      flex-direction: row;
      gap: 10px;
    }

    .member-avatar {
      width: 35px;
      height: 35px;
      font-size: 1rem;
    }

    .actions-cell {
      flex-direction: row;
      gap: 8px;
    }
  }

  @media (max-width: 480px) {
    padding: 60px 8px 8px;

    .title {
      font-size: 1.8rem;
    }

    .subtitle {
      font-size: 0.9rem;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .stat-card {
      padding: 15px 12px;
    }

    .stat-value {
      font-size: 1.8rem;
    }

    .stat-label {
      font-size: 0.9rem;
    }

    .form-container {
      padding: 15px 12px;
    }

    .form-title {
      font-size: 1.3rem;
    }

    .input {
      padding: 10px 12px;
      font-size: 0.9rem;
    }

    .button {
      padding: 10px 16px;
      font-size: 0.9rem;
    }

    .button.small {
      padding: 6px 10px;
      font-size: 0.8rem;
    }

    .table-header,
    .table-row {
      padding: 12px;
    }

    .member-avatar {
      width: 30px;
      height: 30px;
      font-size: 0.9rem;
    }

    .member-name {
      font-size: 0.9rem;
    }

    .member-id {
      font-size: 0.75rem;
    }

    .status-badge {
      font-size: 0.7rem;
      padding: 3px 8px;
    }

    .empty-emoji {
      font-size: 2.5rem;
    }
  }

  @media (max-width: 360px) {
    padding: 50px 5px 5px;

    .title {
      font-size: 1.5rem;
    }

    .form-container,
    .attendance-table,
    .stat-card {
      border-radius: 12px;
    }

    .button {
      padding: 8px 12px;
      font-size: 0.8rem;
    }

    .member-cell {
      flex-direction: column;
      align-items: flex-start;
      gap: 5px;
    }

    .actions-cell {
      flex-direction: column;
      gap: 5px;
    }
  }
`;