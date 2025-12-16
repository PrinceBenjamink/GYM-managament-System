import React, { useState, useEffect } from 'react';
import { AdminPanelStyled } from '../styles/AdminPanel.js';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setUsers(data.data);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setUsers(users.filter(user => user._id !== userId));
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to delete user');
    }
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ role: newRole })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setUsers(users.map(user => 
          user._id === userId ? { ...user, role: newRole } : user
        ));
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to update user role');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <AdminPanelStyled>
      <div className="admin-container">
        <div className="header">
          <h1 className="title">Admin Panel</h1>
          <p className="subtitle">Manage users and system settings</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="users-section">
          <h2 className="section-title">User Management</h2>
          
          <div className="users-grid">
            {users.map(user => (
              <div key={user._id} className="user-card">
                <div className="user-info">
                  <h3 className="user-name">{user.name}</h3>
                  <p className="user-email">{user.email}</p>
                  <span className={`role-badge ${user.role}`}>
                    {user.role}
                  </span>
                </div>
                
                <div className="user-actions">
                  <select 
                    value={user.role} 
                    onChange={(e) => updateUserRole(user._id, e.target.value)}
                    className="role-select"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                  
                  <button 
                    onClick={() => deleteUser(user._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminPanelStyled>
  );
};

export default AdminPanel;