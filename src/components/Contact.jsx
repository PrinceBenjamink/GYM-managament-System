import React, { useState } from 'react';
import { ContactStyled } from '../styles/Contact.js';
import api from '../services/api.js';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/messages', formData);
      
      if (response.data.success) {
        setSuccess('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ContactStyled>
      <div className="contact-container">
        <div className="hero-section">
          <h1 className="title">Get In Touch</h1>
          <p className="subtitle">Ready to start your fitness journey? We're here to help!</p>
        </div>

        <div className="main-section">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="form-title">Send us a Message</h3>
            
            {success && <div className="success-message">{success}</div>}
            {error && <div className="error-message">{error}</div>}

            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="form-input full-width"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="form-input full-width"
              rows="1"
              required
            />

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          
          <div className="image-section">
            <img 
              src="https://images.squarespace-cdn.com/content/v1/58f96b1f9f7456dd4584dd29/1493057629687-0QEQQFL2NH8U51F4NKP2/Front_opt.jpg?format=2500w" 
              alt="Our Gym" 
              className="gym-image"
            />
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="card-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <h3 className="card-title">Visit Us</h3>
            <p className="card-text">123 Fitness Street<br />Gym City, GC 12345</p>
          </div>

          <div className="contact-card">
            <div className="card-icon">
              <i className="fas fa-phone-alt"></i>
            </div>
            <h3 className="card-title">Call Us</h3>
            <p className="card-text">+1 (555) 123-4567<br />Mon-Fri: 6AM-10PM</p>
          </div>

          <div className="contact-card">
            <div className="card-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <h3 className="card-title">Email Us</h3>
            <p className="card-text">info@gymapp.com<br />support@gymapp.com</p>
          </div>
        </div>
      </div>
    </ContactStyled>
  );
};

export default Contact;