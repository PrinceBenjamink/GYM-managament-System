import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { ProfileStyled } from '../styles/Profile.js';
import api from '../services/api.js';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();
  const { colors } = useTheme();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setEditForm({ name: parsedUser.name, email: parsedUser.email });
      fetchUserProfile(parsedUser.id || parsedUser._id);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchUserProfile = async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      if (response.data.success) {
        const updatedUser = response.data.data;
        setUser(updatedUser);
        // Update localStorage with fresh data
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({ name: user.name, email: user.email });
    setError('');
  };

  const handleSave = async () => {
    if (!editForm.name.trim() || !editForm.email.trim()) {
      setError('Name and email are required');
      return;
    }

    setLoading(true);
    try {
      const updateData = {
        name: editForm.name,
        email: editForm.email
      };
      
      if (profileImage && imagePreview) {
        updateData.profileImage = imagePreview;
      }

      const response = await api.put(`/users/${user.id || user._id}`, updateData);
      
      if (response.data.success) {
        const updatedUser = { ...user, ...editForm };
        if (imagePreview) {
          updatedUser.profileImage = imagePreview;
        }
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setIsEditing(false);
        setError('');
        setProfileImage(null);
        setImagePreview(null);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = () => {
    document.getElementById('imageInput').click();
  };

  if (!user) {
    return (
      <ProfileStyled>
        <div className="loading">
          <div className="loading-text">Loading...</div>
        </div>
      </ProfileStyled>
    );
  }



  return (
    <ProfileStyled>
      <div className="container">
        <div className="header">
          <h1 className="title">My Profile</h1>
          <p className="subtitle">Manage your account and fitness journey</p>
        </div>

        <div className="profile-card">
          <div className="avatar-section">
            <div className="avatar-container">
              <img
                src={imagePreview || user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user.name
                )}&size=180&background=3b82f6&color=fff&bold=true`}
                alt="Profile"
                className="avatar"
              />
              <button className="edit-avatar-button" title="Edit Avatar" onClick={handleImageUpload}>
                <i className="fas fa-camera"></i>
              </button>
              <input
                type="file"
                id="imageInput"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </div>
            <div className="user-name">{user.name}</div>
            <div className="user-role">Premium Member</div>
          </div>

          <div className="info-section">
            <h3 className="section-title">Personal Information</h3>
            {error && <div style={{ color: '#ef4444', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
            <div className="info-grid">
              <div className="info">
                <label className="label">
                  <i className="fas fa-user"></i> Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '2px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                ) : (
                  <div className="value">{user.name}</div>
                )}
              </div>
              <div className="info">
                <label className="label">
                  <i className="fas fa-envelope"></i> Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '2px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                ) : (
                  <div className="value">{user.email}</div>
                )}
              </div>
              <div className="info">
                <label className="label">
                  <i className="fas fa-id-card"></i> User ID
                </label>
                <div className="value">{user.id || user._id}</div>
              </div>
              <div className="info">
                <label className="label">
                  <i className="fas fa-calendar"></i> Member Since
                </label>
                <div className="value">
                  {new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </div>

          {user.membershipPlan && (
            <div className="info-section">
              <h3 className="section-title">Membership Plan</h3>
              <div style={{ background: '#f0f9ff', padding: '20px', borderRadius: '12px', border: '2px solid #3b82f6' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '10px' }}>
                  {user.membershipPlan.name || user.membershipPlan}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: '600', color: '#3b82f6', marginBottom: '15px' }}>
                  {user.membershipPlan.price || 'Premium Plan'}
                </div>
                {user.membershipPlan.features && (
                  <div style={{ color: '#64748b' }}>
                    <strong>Features:</strong>
                    <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
                      {user.membershipPlan.features.map((feature, index) => (
                        <li key={index} style={{ marginBottom: '5px' }}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {user.planStartDate && (
                  <div style={{ marginTop: '15px', color: '#64748b', fontSize: '0.9rem' }}>
                    <strong>Active since:</strong> {new Date(user.planStartDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                )}
              </div>
            </div>
          )}

          {user.assignedTrainer && (
            <div className="info-section">
              <h3 className="section-title">Assigned Trainer</h3>
              <div style={{ background: '#f0fdf4', padding: '20px', borderRadius: '12px', border: '2px solid #10b981' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1e293b', marginBottom: '10px' }}>
                  <i className="fas fa-user-tie" style={{ marginRight: '10px', color: '#10b981' }}></i>
                  {user.assignedTrainer.name || user.assignedTrainer}
                </div>
                <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                  Your personal trainer for guidance and support
                </div>
              </div>
            </div>
          )}



          <div className="actions">
            <Link to="/dashboard" className="button secondary-button">
              <i className="fas fa-arrow-left"></i> Back to Dashboard
            </Link>
            {isEditing ? (
              <>
                <button 
                  className="button primary-button" 
                  onClick={handleSave}
                  disabled={loading}
                >
                  <i className="fas fa-save"></i> {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button className="button secondary-button" onClick={handleCancel}>
                  <i className="fas fa-times"></i> Cancel
                </button>
              </>
            ) : (
              <button className="button primary-button" onClick={handleEdit}>
                <i className="fas fa-edit"></i> Edit Profile
              </button>
            )}
            <button className="button danger-button" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </div>
      </div>
    </ProfileStyled>
  );
};

export default Profile;

