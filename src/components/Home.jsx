import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { HomeStyled } from '../styles/Home.js';

const Home = () => {
  const { colors } = useTheme();
  
  return (
    <HomeStyled>
      <div className="home-container">
        <section className="hero">
          <div className="hero-content">
            <div className="hero-left">
              <span className="hero-badge">Premium Fitness Solutions</span>
              <h1 className="hero-title">
                Professional <span className="highlight">Fitness Excellence</span>
              </h1>
              <p className="hero-description">
                Experience world-class fitness facilities with certified personal trainers, cutting-edge equipment, and comprehensive wellness programs designed for optimal results.
              </p>
              <div className="hero-buttons">
                <Link to="/register" className="btn-primary">
                  Begin Membership
                </Link>
                <Link to="/about" className="btn-secondary">
                  <i className="fas fa-info-circle"></i>
                  Learn More
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">5K+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
                <div className="stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Gym Access</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100+</span>
                  <span className="stat-label">Equipment</span>
                </div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-image-container">
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=700&fit=crop" 
                  alt="Fitness Training" 
                  className="hero-image"
                />
                <div className="floating-card card-1">
                  <i className="fas fa-dumbbell"></i>
                  <span>Strength Training</span>
                </div>
                <div className="floating-card card-2">
                  <i className="fas fa-heartbeat"></i>
                  <span>Cardio Workouts</span>
                </div>
                <div className="floating-card card-3">
                  <i className="fas fa-users"></i>
                  <span>Group Classes</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      <section className="features">
        <div className="container">
          <h2 className="heading">Why We're Different</h2>
          <div className="features-grid">
            {[
              { 
                icon: 'fas fa-medal', 
                value: '15+', 
                name: 'Awards Won',
                image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&h=300&fit=crop',
                circularClass: 'circular__parent1',
                boxClass: 'box1'
              },
              { 
                icon: 'fas fa-graduation-cap', 
                value: '25+', 
                name: 'Certified Trainers',
                image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop',
                circularClass: 'circular__parent2',
                boxClass: 'box2'
              },
              { 
                icon: 'fas fa-clock', 
                value: '12', 
                name: 'Years Established',
                image: 'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?w=400&h=300&fit=crop',
                circularClass: 'circular__parent3',
                boxClass: 'box3'
              }
            ].map((item, index) => (
              <div key={index} className="box">
                <div className="box__content" style={{backgroundImage: `url(${item.image})`}}>
                  <div className="overlay-content">
                    <div className={item.circularClass}>
                      <div className="circle">
                        <i className={item.icon}></i>
                      </div>
                    </div>
                    <div className="value">{item.value}</div>
                    <div className="name">{item.name}</div>
                  </div>
                </div>
                <div className={item.boxClass}></div>
              </div>
            ))
          }
          </div>
        </div>
      </section>
      </div>
    </HomeStyled>
  );
};

export default Home;

