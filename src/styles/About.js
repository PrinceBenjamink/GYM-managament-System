import styled from "styled-components";

export const AboutStyled = styled.div`
  .container {
    min-height: 100vh;
    background: linear-gradient(rgba(30, 41, 59, 0.3), rgba(59, 130, 246, 0.3)),
      url("https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&h=1080&fit=crop");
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
    color: #ffffff;
    margin-bottom: 1rem;
    text-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .title:hover {
    transform: scale(1.05);
    text-shadow: 0 0 30px rgba(59, 130, 246, 1), 0 0 40px rgba(96, 165, 250, 0.8);
  }

  .subtitle {
    font-size: 1.3rem;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 500;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem 4rem;
  }

  .section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    margin-bottom: 6rem;
    background-color: rgba(30, 41, 59, 0.3);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 20px;
    padding: 3rem;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
    transition: all 0.4s ease;
    cursor: pointer;
  }

  .section:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 35px 70px rgba(0, 0, 0, 0.4), 0 0 30px rgba(59, 130, 246, 0.3);
    border-color: rgba(59, 130, 246, 0.6);
    background-color: rgba(30, 41, 59, 0.4);
  }

  // .grid {
  //   backdrop-filter: blur(100px);
  //   padding: 0.5rem 1rem;
  //   border-radius: 12px;
  // }
  .section.team {
    grid-template-columns: 1fr 1fr;
  }

  .section.team .section-image {
    order: -1;
  }

  .section-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .icon-wrapper {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .icon-wrapper:hover {
    transform: scale(1.2) rotate(360deg);
    box-shadow: 0 12px 35px rgba(59, 130, 246, 0.6), 0 0 20px rgba(96, 165, 250, 0.8);
  }

  .icon-wrapper i {
    font-size: 2rem;
    color: white;
  }

  .section-title {
    font-size: 2.5rem;
    font-weight: 800;
    color: #ffffff;
    text-shadow: 0 0 15px rgba(59, 130, 246, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(100px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
    margin-bottom: 1rem;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .section-title:hover {
    transform: translateX(10px) scale(1.02);
    text-shadow: 0 0 25px rgba(59, 130, 246, 1), 0 0 35px rgba(96, 165, 250, 0.8);
  }

  .section-text {
    font-size: 1.1rem;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.9);
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(100px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .section-image {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }

  .section-image img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .section-image:hover img {
    transform: scale(1.1) rotate(2deg);
  }

  .section-image:hover {
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(59, 130, 246, 0.4);
  }

  .stats {
    display: flex;
    gap: 2rem;
    margin-top: 1rem;
    backdrop-filter: blur(100px);
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }

  .stat {
    text-align: center;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .stat:hover {
    transform: translateY(-5px) scale(1.1);
  }

  .stat:hover .stat-number {
    color: #60a5fa;
    text-shadow: 0 0 15px rgba(96, 165, 250, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.5);
  }

  .stat-number {
    display: block;
    font-size: 2.5rem;
    font-weight: 800;
    color: #3b82f6;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  }

  .stat-label {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
    font-weight: 500;
  }

  .team-features {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .feature {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .feature:hover {
    transform: translateX(10px) scale(1.05);
    background: rgba(59, 130, 246, 0.2);
    box-shadow: 0 5px 15px rgba(59, 130, 246, 0.3);
  }

  .feature:hover i {
    transform: scale(1.3);
    color: #60a5fa;
  }

  .feature i {
    font-size: 1.2rem;
    color: #3b82f6;
    width: 24px;
  }

  .feature span {
    color: white;
    font-weight: 500;
  }

  .facilities-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .facility {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
  }

  .facility:hover {
    background: rgba(59, 130, 246, 0.2);
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
  }

  .facility:hover i {
    transform: scale(1.3) rotate(10deg);
    color: #60a5fa;
  }

  .facility i {
    font-size: 1.5rem;
    color: #3b82f6;
    width: 24px;
  }

  .facility span {
    color: white;
    font-weight: 500;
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

    .content {
      padding: 0 1rem 2rem;
    }

    .section {
      grid-template-columns: 1fr;
      gap: 2rem;
      padding: 2rem;
      margin-bottom: 3rem;
    }

    .section.team {
      grid-template-columns: 1fr;
    }

    .section.team .section-image {
      order: -1;
    }

    .stats {
      justify-content: center;
    }

    .facilities-grid {
      grid-template-columns: 1fr;
    }

    .section-image img {
      height: 250px;
    }
  }

  @media (max-width: 480px) {
    .title {
      font-size: 2rem;
    }

    .section {
      padding: 1.5rem;
    }

    .stats {
      flex-direction: column;
      gap: 1rem;
    }

    .stat-number {
      font-size: 2rem;
    }
  }
`;
