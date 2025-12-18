import { useTheme } from '../context/ThemeContext.jsx';
import { AboutStyled } from '../styles/About.js';

const About = () => {
  const { colors } = useTheme();

  return (
    <AboutStyled>
      <div className="container">
        <div className="hero-section">
          <h1 className="title">About Our Fitness Center</h1>
          <p className="subtitle">Transforming lives through fitness excellence since 2010</p>
        </div>

        <div className="content">
          <div className="section mission">
            <div className="section-content">
              <div className="icon-wrapper">
                <i className="fas fa-bullseye"></i>
              </div>
              <div className="grid">  
              <h2 className="section-title">Our Mission</h2>
              <p className="section-text">
                We are dedicated to helping you achieve your fitness goals through state-of-the-art equipment, expert guidance, and a supportive community. Our mission is to make fitness accessible to everyone, regardless of their fitness level or experience.
              </p>
              <div className="stats">
                <div className="stat">
                  <span className="stat-number">5000+</span>
                  <span className="stat-label">Happy Members</span>
                </div>
                <div className="stat">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Years Experience</span>
                </div>
              </div>
              </div>
            </div>
            <div className="section-image">
              <img src="https://plus.unsplash.com/premium_photo-1661301057249-bd008eebd06a?q=80&w=1170&auto=format&fit=crop" alt="Our Mission" />
            </div>
          </div>

          <div className="section team">
            <div className="section-image">
              <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&h=400&fit=crop" alt="Our Team" />
            </div>
            <div className="section-content">
              <div className="icon-wrapper">
                <i className="fas fa-users"></i>
              </div>
              <h2 className="section-title">Expert Team</h2>
              <p className="section-text">
                Our team consists of certified fitness professionals who are passionate about helping you succeed. From personal trainers to nutrition experts, we have the knowledge and experience to guide you on your fitness journey.
              </p>
              <div className="team-features">
                <div className="feature">
                  <i className="fas fa-certificate"></i>
                  <span>Certified Trainers</span>
                </div>
                <div className="feature">
                  <i className="fas fa-apple-alt"></i>
                  <span>Nutrition Experts</span>
                </div>
                <div className="feature">
                  <i className="fas fa-heart"></i>
                  <span>Wellness Coaches</span>
                </div>
              </div>
            </div>
          </div>

          <div className="section facilities">
            <div className="section-content">
              <div className="icon-wrapper">
                <i className="fas fa-dumbbell"></i>
              </div>
              <h2 className="section-title">World-Class Facilities</h2>
              <p className="section-text">
                We offer a wide range of facilities including cardio equipment, strength training machines, free weights, group fitness classes, and more. Our facilities are open 24/7 to accommodate your busy schedule.
              </p>
              <div className="facilities-grid">
                <div className="facility">
                  <i className="fas fa-running"></i>
                  <span>Cardio Zone</span>
                </div>
                <div className="facility">
                  <i className="fas fa-weight-hanging"></i>
                  <span>Strength Training</span>
                </div>
                <div className="facility">
                  <i className="fas fa-swimmer"></i>
                  <span>Swimming Pool</span>
                </div>
                <div className="facility">
                  <i className="fas fa-spa"></i>
                  <span>Wellness Center</span>
                </div>
              </div>
            </div>
            <div className="section-image">
              <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop" alt="Our Facilities" />
            </div>
          </div>
        </div>
      </div>
    </AboutStyled>
  );
};

export default About;

