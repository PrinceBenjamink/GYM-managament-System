import styled from 'styled-components';

export const DashboardStyled = styled.div`
  .dashboard-container {
    min-height: 100vh;
    background: linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.95)), url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    padding: 100px 20px 20px;
    animation: fadeIn 0.5s ease-in;
  }

  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-size: 1.2rem;
    color: #64748b;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 40px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
  }

  .subhead {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 5px;
  }

  .title {
    font-size: 2.5rem;
    font-weight: 800;
    color: #1e293b;
    margin-bottom: 10px;
  }

  .lead {
    color: #64748b;
    font-size: 1rem;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .location {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #64748b;
    font-size: 0.9rem;
  }

  .outline-button {
    padding: 10px 20px;
    border: 2px solid #e2e8f0;
    background: transparent;
    color: #64748b;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .outline-button:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  .accent-button {
    padding: 12px 24px;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    border: none;
    border-radius: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
  }

  .accent-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(59, 130, 246, 0.4);
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
  }

  .stat-card {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    padding: 25px;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    gap: 20px;
    transition: transform 0.3s ease;
  }

  .stat-card:hover {
    transform: translateY(-5px);
  }

  .stat-icon {
    font-size: 2.5rem;
  }

  .stat-label {
    font-size: 0.9rem;
    color: #64748b;
    margin-bottom: 5px;
  }

  .stat-value {
    font-size: 1.8rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 2px;
  }

  .stat-sub {
    font-size: 0.8rem;
    color: #94a3b8;
  }

  .main-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 30px;
    margin-bottom: 40px;
  }

  .card, .card-large {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
  }

  .section-title {
    font-size: 1.3rem;
    font-weight: 700;
    color: #1e293b;
  }

  .section-hint {
    font-size: 0.9rem;
    color: #64748b;
  }

  .chart-row {
    display: flex;
    justify-content: space-between;
    align-items: end;
    height: 200px;
    gap: 10px;
  }

  .chart-bar-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
  }

  .chart-bar {
    width: 100%;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    border-radius: 4px 4px 0 0;
    min-height: 20px;
    margin-bottom: 10px;
  }

  .chart-label {
    font-size: 0.8rem;
    color: #64748b;
  }

  .radial-wrap {
    text-align: center;
  }

  .radial-outer {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: conic-gradient(#3b82f6 0deg 288deg, #e2e8f0 288deg 360deg);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
  }

  .radial-inner {
    width: 80px;
    height: 80px;
    background: white;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .radial-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1e293b;
  }

  .radial-text {
    font-size: 0.8rem;
    color: #64748b;
  }

  .helper-text {
    font-size: 0.9rem;
    color: #64748b;
    line-height: 1.5;
  }

  .goal-list, .schedule-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .goal-item, .schedule-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid #f1f5f9;
  }

  .goal-item:last-child, .schedule-item:last-child {
    border-bottom: none;
  }

  .goal-title, .schedule-title {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 5px;
  }

  .goal-meta, .schedule-time {
    font-size: 0.9rem;
    color: #64748b;
  }

  .goal-tag, .schedule-tag {
    padding: 4px 12px;
    background: #f1f5f9;
    color: #64748b;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
  }

  .lower-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
  }

  .trainer-grid {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .trainer-card {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    background: #f8fafc;
    border-radius: 12px;
  }

  .trainer-avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    object-fit: cover;
  }

  .trainer-name {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 5px;
  }

  .trainer-role {
    font-size: 0.9rem;
    color: #64748b;
  }

  .diet-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: #f8fafc;
    border-radius: 12px;
  }

  .diet-title {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 5px;
  }

  .diet-text {
    font-size: 0.9rem;
    color: #64748b;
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
    .header {
      flex-direction: column;
      gap: 20px;
      align-items: flex-start;
    }

    .header-actions {
      flex-wrap: wrap;
    }

    .title {
      font-size: 2rem;
    }

    .main-grid {
      grid-template-columns: 1fr;
    }

    .stats-grid {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }
  }

  @media (max-width: 992px) and (min-width: 769px) {
    .main-grid {
      grid-template-columns: 1fr 1fr;
    }
  }
`;