import styled from 'styled-components';

export const ProfileStyled = styled.div`
  .container {
    min-height: 100vh;
    background: linear-gradient(rgba(30, 41, 59, 0.3), rgba(59, 130, 246, 0.3)), url('https://images.unsplash.com/photo-1576245482638-5372c1015856?w=1920&h=1080&fit=crop');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    padding: 2rem;
    animation: fadeIn 0.5s ease-in;
  }

  .header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .title {
    font-size: 3rem;
    font-weight: 800;
    color: #ffffff;
    margin-bottom: 0.5rem;
    text-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .title:hover {
    transform: scale(1.05);
    text-shadow: 0 0 30px rgba(59, 130, 246, 1), 0 0 40px rgba(96, 165, 250, 0.8);
  }

  .subtitle {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .profile-card {
    max-width: 800px;
    margin: 0 auto;
    background-color: rgba(30, 41, 59, 0.3);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 20px;
    padding: 3rem;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
    transition: all 0.4s ease;
  }

  .profile-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 35px 70px rgba(0, 0, 0, 0.4), 0 0 30px rgba(59, 130, 246, 0.3);
    border-color: rgba(59, 130, 246, 0.6);
  }

  .avatar-section {
    text-align: center;
    margin-bottom: 3rem;
  }

  .avatar-container {
    position: relative;
    display: inline-block;
    margin-bottom: 1.5rem;
  }

  .avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    border: 4px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .avatar:hover {
    transform: scale(1.1) rotate(5deg);
    border-color: rgba(59, 130, 246, 0.8);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.5);
  }

  .edit-avatar-button {
    position: absolute;
    bottom: 0;
    right: 0;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    border: none;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
  }

  .edit-avatar-button:hover {
    transform: scale(1.2) rotate(360deg);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.6), 0 0 15px rgba(96, 165, 250, 0.8);
  }

  .user-name {
    font-size: 2rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.5rem;
    text-shadow: 0 0 15px rgba(59, 130, 246, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .user-name:hover {
    transform: scale(1.05);
    text-shadow: 0 0 25px rgba(59, 130, 246, 1), 0 0 35px rgba(96, 165, 250, 0.8);
  }

  .user-role {
    font-size: 1.1rem;
    color: #3b82f6;
    font-weight: 500;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .info-section {
    margin-bottom: 3rem;
  }

  .section-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 1.5rem;
    text-shadow: 0 0 15px rgba(59, 130, 246, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(50px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .section-title:hover {
    transform: translateX(10px) scale(1.02);
    text-shadow: 0 0 25px rgba(59, 130, 246, 1), 0 0 35px rgba(96, 165, 250, 0.8);
  }

  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 650px) {
    .info-grid {
      grid-template-columns: 1fr;
    }
  }

  .info {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    padding: 1.5rem;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .info:hover {
    transform: translateY(-5px) scale(1.02);
    background: rgba(59, 130, 246, 0.1);
    border-color: rgba(59, 130, 246, 0.4);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.2);
  }

  .label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 0.5rem;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .label i {
    color: #3b82f6;
  }

  .value {
    font-size: 1.1rem;
    font-weight: 600;
    color: white;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  @media (max-width: 650px) {
    .stats-grid {
      grid-template-columns: 1fr;
    }
  }

  .stat-box {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    padding: 2rem 1rem;
    text-align: center;
    transition: all 0.3s ease;
  }

  .stat-box:hover {
    transform: translateY(-10px) scale(1.05);
    background: rgba(59, 130, 246, 0.1);
    border-color: rgba(59, 130, 246, 0.4);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(59, 130, 246, 0.3);
  }

  .stat-box:hover .stat-value {
    color: #60a5fa;
    text-shadow: 0 0 15px rgba(96, 165, 250, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
  }

  .stat-value {
    font-size: 2.5rem;
    font-weight: 800;
    color: #3b82f6;
    margin-bottom: 0.5rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  }

  .stat-label {
    font-size: 1rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.8);
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .button {
    padding: 1rem 2rem;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .secondary-button {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.3);
  }

  .secondary-button:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
  }

  .primary-button {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
  }

  .primary-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 12px 35px rgba(59, 130, 246, 0.6);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }

  .danger-button {
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
    box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4);
  }

  .danger-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 12px 35px rgba(239, 68, 68, 0.6);
    background: linear-gradient(135deg, #dc2626, #b91c1c);
  }

  .loading {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  }

  .loading-text {
    font-size: 1.5rem;
    color: white;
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

  @media (max-width: 1024px) {
    .container {
      padding: 1.5rem;
    }

    .profile-card {
      max-width: 700px;
      padding: 2.5rem;
    }

    .title {
      font-size: 2.8rem;
    }

    .info-grid {
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .stats-grid {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }
  }

  @media (max-width: 768px) {
    .container {
      padding: 0.8rem;
      background-attachment: scroll;
    }

    .profile-card {
      padding: 1.2rem;
      margin: 0;
      border-radius: 15px;
      max-width: 100%;
    }

    .title {
      font-size: 2rem;
      line-height: 1.2;
    }

    .subtitle {
      font-size: 0.95rem;
      margin-bottom: 0;
    }

    .avatar-section {
      margin-bottom: 2rem;
    }

    .avatar {
      width: 90px;
      height: 90px;
    }

    .edit-avatar-button {
      width: 30px;
      height: 30px;
    }

    .user-name {
      font-size: 1.4rem;
      margin-bottom: 0.3rem;
    }

    .user-role {
      font-size: 1rem;
    }

    .info-section {
      margin-bottom: 2rem;
    }

    .section-title {
      font-size: 1.3rem;
      margin-bottom: 1rem;
    }

    .info-grid {
      grid-template-columns: 1fr;
      gap: 0.8rem;
    }

    .info {
      padding: 1rem;
      border-radius: 10px;
    }

    .label {
      font-size: 0.85rem;
      margin-bottom: 0.3rem;
    }

    .value {
      font-size: 1rem;
      word-break: break-word;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 0.8rem;
    }

    .stat-box {
      padding: 1.2rem 1rem;
    }

    .stat-value {
      font-size: 2rem;
    }

    .stat-label {
      font-size: 0.9rem;
    }

    .actions {
      flex-direction: column;
      align-items: stretch;
      gap: 0.6rem;
      margin-top: 1.5rem;
    }

    .button {
      width: 100%;
      justify-content: center;
      padding: 0.9rem 1.5rem;
      font-size: 0.9rem;
      border-radius: 10px;
    }
  }

  @media (max-width: 480px) {
    .container {
      padding: 0.3rem;
      min-height: 100vh;
    }

    .header {
      margin-bottom: 1.5rem;
      padding: 0 0.5rem;
    }

    .profile-card {
      padding: 0.8rem;
      margin: 0;
      border-radius: 12px;
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
    }

    .title {
      font-size: 1.6rem;
      line-height: 1.1;
    }

    .subtitle {
      font-size: 0.85rem;
    }

    .avatar-section {
      margin-bottom: 1.5rem;
    }

    .avatar {
      width: 70px;
      height: 70px;
    }

    .edit-avatar-button {
      width: 24px;
      height: 24px;
      font-size: 0.7rem;
    }

    .user-name {
      font-size: 1.2rem;
    }

    .user-role {
      font-size: 0.9rem;
    }

    .info-section {
      margin-bottom: 1.5rem;
    }

    .section-title {
      font-size: 1.1rem;
      margin-bottom: 0.8rem;
    }

    .info {
      padding: 0.7rem;
      border-radius: 8px;
    }

    .label {
      font-size: 0.75rem;
      margin-bottom: 0.2rem;
    }

    .value {
      font-size: 0.9rem;
      word-break: break-all;
      line-height: 1.3;
    }

    .stat-box {
      padding: 1rem 0.8rem;
    }

    .stat-value {
      font-size: 1.8rem;
    }

    .stat-label {
      font-size: 0.8rem;
    }

    .actions {
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .button {
      padding: 0.8rem 1rem;
      font-size: 0.8rem;
      border-radius: 8px;
      min-height: 44px;
    }
  }

  @media (max-width: 360px) {
    .container {
      padding: 0.2rem;
    }

    .profile-card {
      padding: 0.6rem;
      border-radius: 10px;
    }

    .title {
      font-size: 1.4rem;
    }

    .subtitle {
      font-size: 0.8rem;
    }

    .avatar {
      width: 60px;
      height: 60px;
    }

    .edit-avatar-button {
      width: 20px;
      height: 20px;
      font-size: 0.6rem;
    }

    .user-name {
      font-size: 1.1rem;
    }

    .user-role {
      font-size: 0.8rem;
    }

    .section-title {
      font-size: 1rem;
    }

    .info {
      padding: 0.6rem;
    }

    .label {
      font-size: 0.7rem;
    }

    .value {
      font-size: 0.85rem;
    }

    .stat-value {
      font-size: 1.6rem;
    }

    .stat-label {
      font-size: 0.75rem;
    }

    .button {
      padding: 0.7rem 0.8rem;
      font-size: 0.75rem;
      min-height: 40px;
    }
  }

  @media (max-width: 320px) {
    .container {
      padding: 0.1rem;
    }

    .profile-card {
      padding: 0.5rem;
    }

    .title {
      font-size: 1.2rem;
    }

    .avatar {
      width: 50px;
      height: 50px;
    }

    .user-name {
      font-size: 1rem;
    }

    .section-title {
      font-size: 0.9rem;
    }

    .info {
      padding: 0.5rem;
    }

    .button {
      padding: 0.6rem;
      font-size: 0.7rem;
    }
  }
`;