import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RegisterStyled } from '../styles/Register.js';

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Mock registration - replace with actual API call
      setSuccess('Admin account created successfully!');
      localStorage.setItem('user', JSON.stringify({
        ...formData,
        role: 'admin',
        id: Date.now()
      }));
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegisterStyled>
      <div className="container">
        <div className="form-container">
          <h2 className="title">Admin Registration</h2>
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="label" htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input"
                placeholder="Enter your full name"
              />
            </div>
            <div className="form-group">
              <label className="label" htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input"
                placeholder="Enter your email"
              />
            </div>
            <div className="form-group">
              <label className="label" htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="input"
                placeholder="Create a strong password"
              />
            </div>
            <button
              type="submit"
              className="button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Admin Account'}
            </button>
          </form>
          <p className="link">
            Already have an account?{' '}
            <Link to="/login" className="link-text">Sign in here</Link>
          </p>
          <p className="link">
            Regular user?{' '}
            <Link to="/register" className="link-text">Register as Member</Link>
          </p>
        </div>
      </div>
    </RegisterStyled>
  );
};

export default AdminRegister;