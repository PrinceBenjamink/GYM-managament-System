import styled from 'styled-components';

export const HomeStyled = styled.div`
  .home-container {
    min-height: 100vh;
    background: #f8fafc;
    color: #1e293b;
  }

  .hero {
    padding: 100px 20px;
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
    color: white;
    min-height: 90vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="%23334155" stroke-width="0.5" opacity="0.3"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
    opacity: 0.1;
  }

  .hero-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    max-width: 1200px;
    margin: 0 auto;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .hero-left {
    animation: slideInLeft 0.8s ease-out;
  }

  .hero-badge {
    display: inline-block;
    background: rgba(59, 130, 246, 0.15);
    border: 1px solid rgba(59, 130, 246, 0.4);
    color: #3b82f6;
    padding: 10px 20px;
    border-radius: 6px;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 24px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .hero-title {
    font-size: 3.8rem;
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 24px;
  }

  .highlight {
    background: linear-gradient(135deg, #3b82f6, #60a5fa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-description {
    font-size: 1.2rem;
    line-height: 1.6;
    opacity: 0.9;
    margin-bottom: 32px;
    color: #cbd5e1;
  }

  .hero-buttons {
    display: flex;
    gap: 16px;
    margin-bottom: 40px;
  }

  .btn-primary {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    padding: 16px 32px;
    border-radius: 12px;
    text-decoration: none;
    font-weight: 600;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
  }

  .btn-primary:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
  }

  .btn-secondary {
    background: transparent;
    color: white;
    padding: 16px 32px;
    border: 2px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    text-decoration: none;
    font-weight: 600;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.3);
    transform: translateY(-3px) scale(1.02);
  }

  .hero-stats {
    display: flex;
    gap: 32px;
  }

  .stat {
    text-align: left;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .stat:hover {
    transform: translateY(-5px) scale(1.1);
  }

  .stat:hover .stat-number {
    color: #60a5fa;
    text-shadow: 0 0 10px rgba(96, 165, 250, 0.5);
  }

  .stat-number {
    display: block;
    font-size: 2.2rem;
    font-weight: 700;
    color: #3b82f6;
    line-height: 1;
  }

  .stat-label {
    font-size: 0.9rem;
    color: #94a3b8;
    font-weight: 500;
  }

  .hero-right {
    position: relative;
    animation: slideInRight 0.8s ease-out;
  }

  .hero-image-container {
    position: relative;
  }

  .hero-image {
    width: 100%;
    height: 500px;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    transition: all 0.4s ease;
  }

  .hero-image:hover {
    transform: scale(1.05) rotate(2deg);
    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
  }

  .floating-card {
    position: absolute;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(10px);
    padding: 18px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    gap: 12px;
    color: #1e293b;
    font-weight: 500;
    font-size: 0.95rem;
    border: 1px solid rgba(59, 130, 246, 0.1);
    animation: float 3s ease-in-out infinite;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .floating-card:hover {
    transform: translateY(-10px) scale(1.1);
    box-shadow: 0 8px 30px rgba(59, 130, 246, 0.3);
    background: rgba(59, 130, 246, 0.1);
    border-color: rgba(59, 130, 246, 0.3);
  }

  .floating-card i {
    font-size: 1.2rem;
    color: #3b82f6;
  }

  .card-1 {
    top: 20px;
    right: -20px;
    animation-delay: 0s;
  }

  .card-2 {
    bottom: 120px;
    left: -30px;
    animation-delay: 1s;
  }

  .card-3 {
    bottom: 20px;
    right: 20px;
    animation-delay: 2s;
  }

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .features {
    padding: 6rem 2rem;
    background: #ffffff;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .heading {
    text-align: center;
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 4rem;
    background: linear-gradient(135deg, #1e293b, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2.5rem;
  }

  .box {
    position: relative;
    text-align: center;
    padding: 0.8rem;
    border-radius: 10px;
    z-index: 2;
    margin-top: 25px;
    transition: all 0.4s ease;
    animation: fadeInUp 0.8s ease-out forwards;
    opacity: 0;
    transform: translateY(30px);
    cursor: pointer;
  }

  .box:hover {
    transform: translateY(-10px) scale(1.05);
  }

  .box:hover .box__content {
    transform: rotateY(5deg);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
  }

  .box:hover .circular__parent1,
  .box:hover .circular__parent2,
  .box:hover .circular__parent3 {
    transform: translate(-50%, -50%) scale(1.2) rotate(360deg);
  }

  .box:hover .circular__parent2 {
    transform: translate(-50%, 50%) scale(1.2) rotate(360deg);
  }

  .box:nth-child(1) {
    animation-delay: 0.2s;
  }

  .box:nth-child(2) {
    animation-delay: 0.4s;
  }

  .box:nth-child(3) {
    animation-delay: 0.6s;
  }

  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .box__content {
    position: relative;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    width: 100%;
    height: 300px;
    overflow: visible;
    transition: all 0.4s ease;
  }

  .overlay-content {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 10px;
  }

  .box1, .box2, .box3 {
    border-radius: 10px;
    height: 50%;
    width: 100%;
    z-index: -1;
    left: 0;
    right: 0;
    position: absolute;
    bottom: 0;
  }

  .box2 {
    top: 0;
    bottom: auto;
  }

  .box1 {
    background-color: #00c5a7;
  }

  .box2 {
    background-color: #00bdeb;
  }

  .box3 {
    background-color: #f3b04f;
  }

  .circular__parent1, .circular__parent2, .circular__parent3 {
    position: absolute;
    left: 50%;
    top: 0;
    width: 90px;
    height: 90px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.4rem;
    transform: translate(-50%, -50%);
    transition: all 0.4s ease;
  }

  .circular__parent2 {
    bottom: 0px;
    top: auto;
    transform: translate(-50%, 50%);
  }

  .circular__parent1 {
    background-color: #00c5a7;
  }

  .circular__parent2 {
    background-color: #00bdeb;
  }

  .circular__parent3 {
    background-color: #f3b04f;
  }

  .circle {
    width: 70px;
    height: 70px;
    padding: 0.4rem;
    border-radius: 50%;
    background: white;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.3);
  }

  .circle i {
    font-size: 30px;
  }

  .circular__parent1 .circle i {
    color: #00c5a7;
  }

  .circular__parent2 .circle i {
    color: #00bdeb;
  }

  .circular__parent3 .circle i {
    color: #f3b04f;
  }

  .value {
    font-size: 40px;
    font-weight: 900;
    color: white;
    margin-bottom: 0.5rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  }

  .name {
    font-size: 20px;
    font-weight: 500;
    color: white;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
  }



  /* Large Desktop */
  @media (min-width: 1200px) {
    .hero {
      padding: 4rem;
    }
    
    .hero-title {
      font-size: 5rem;
    }
    
    .features-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 3rem;
    }
  }

  /* Desktop */
  @media (max-width: 1199px) and (min-width: 992px) {
    .hero-title {
      font-size: 3.5rem;
    }
    
    .features {
      padding: 5rem 2rem;
    }
  }

  /* Tablet */
  @media (max-width: 991px) and (min-width: 769px) {
    .hero {
      padding: 2rem 1.5rem;
      min-height: 80vh;
    }
    
    .hero-title {
      font-size: 3rem;
    }
    
    .hero-subtitle {
      font-size: 1.2rem;
    }
    
    .features {
      padding: 4rem 1.5rem;
    }
    
    .heading {
      font-size: 2.5rem;
    }
    
    .features-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }
    
    .box__content {
      height: 280px;
    }
  }

  /* Mobile */
  @media (max-width: 768px) {
    .hero {
      padding: 80px 20px;
      min-height: 100vh;
    }

    .hero-content {
      grid-template-columns: 1fr;
      gap: 40px;
      text-align: center;
    }

    .hero-title {
      font-size: 2.8rem;
    }

    .hero-description {
      font-size: 1.1rem;
    }

    .hero-buttons {
      flex-direction: column;
      align-items: center;
    }

    .btn-primary,
    .btn-secondary {
      width: 100%;
      max-width: 280px;
      justify-content: center;
    }

    .hero-stats {
      justify-content: center;
      gap: 24px;
    }

    .stat {
      text-align: center;
    }

    .hero-image {
      height: 400px;
    }

    .floating-card {
      display: none;
    }
    
    .features {
      padding: 3rem 1rem;
    }
    
    .heading {
      font-size: 2rem;
      margin-bottom: 2rem;
    }
    
    .features-grid {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    
    .box__content {
      height: 250px;
    }
    
    .circular__parent1, .circular__parent2, .circular__parent3 {
      width: 70px;
      height: 70px;
    }
    
    .circle {
      width: 50px;
      height: 50px;
    }
    
    .circle i {
      font-size: 24px;
    }
    
    .value {
      font-size: 32px;
    }
    
    .name {
      font-size: 16px;
    }
  }

  /* Small Mobile */
  @media (max-width: 480px) {
    .hero {
      padding: 60px 15px;
    }
    
    .hero-title {
      font-size: 2.2rem;
    }
    
    .hero-description {
      font-size: 1rem;
    }

    .hero-stats {
      flex-direction: column;
      gap: 16px;
    }

    .hero-image {
      height: 300px;
    }
    
    .features {
      padding: 2rem 0.5rem;
    }
    
    .heading {
      font-size: 1.8rem;
    }
    
    .box__content {
      height: 220px;
      padding: 0.8rem;
    }
    
    .feature-image {
      height: 100px;
    }
    
    .circular__parent1, .circular__parent2, .circular__parent3 {
      width: 60px;
      height: 60px;
    }
    
    .circle {
      width: 40px;
      height: 40px;
    }
    
    .circle i {
      font-size: 20px;
    }
    
    .value {
      font-size: 28px;
    }
    
    .name {
      font-size: 14px;
    }
  }

  /* Extra Small Mobile */
  @media (max-width: 360px) {
    .hero-title {
      font-size: 1.8rem;
    }
    
    .hero-subtitle {
      font-size: 0.9rem;
    }
    
    .cta-button {
      padding: 0.7rem 1.2rem;
      font-size: 0.8rem;
    }
    
    .heading {
      font-size: 1.5rem;
    }
    
    .box__content {
      height: 200px;
    }
    
    .value {
      font-size: 24px;
    }
    
    .name {
      font-size: 12px;
    }
  }
`;