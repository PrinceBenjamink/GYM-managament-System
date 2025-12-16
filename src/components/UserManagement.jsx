import React, { useState, useEffect } from 'react';
import { UserManagementStyled } from '../styles/UserManagement.js';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const userData = localStorage.getItem('user');
      if (!userData) {
        setError('Please login first');
        return;
      }
      
      const user = JSON.parse(userData);
      const response = await fetch('http://localhost:5000/api/users', {
        headers: {
          'Authorization': `Bearer ${user.token}`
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
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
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
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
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

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  if (loading) return <div className="loading">Loading users...</div>;

  return (
    <UserManagementStyled>
      <div className="management-container">
        <div className="header">
          <h1 className="title">User Management</h1>
          <p className="subtitle">Manage all registered users</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Roles</option>
            <option value="user">Users</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{users.length}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{users.filter(u => u.role === 'user').length}</div>
            <div className="stat-label">Regular Users</div>
          </div>
        </div>

        <div className="users-table">
          <div className="table-header">
            <div className="header-cell">User</div>
            <div className="header-cell">Email</div>
            <div className="header-cell">Role</div>
            <div className="header-cell">Joined</div>
            <div className="header-cell">Actions</div>
          </div>
          
          {filteredUsers.map(user => (
            <div key={user._id} className="table-row">
              <div className="cell user-cell">
                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <div className="user-name">{user.name}</div>
              </div>
              <div className="cell">{user.email}</div>
              <div className="cell">
                <span className={`role-badge ${user.role}`}>
                  {user.role}
                </span>
              </div>
              <div className="cell">
                {new Date(user.createdAt).toLocaleDateString()}
              </div>
              <div className="cell actions-cell">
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

        {users.length === 0 ? (
          <div className="no-users">
            No users found. Users will appear here after registration.
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="no-users">
            No users found matching your criteria.
          </div>
        ) : null}
      </div>
    </UserManagementStyled>
  );
};

export default UserManagement;