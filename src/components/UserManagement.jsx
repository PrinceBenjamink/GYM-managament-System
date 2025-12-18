import React, { useState, useEffect } from 'react';
import { UserManagementStyled } from '../styles/UserManagement.js';
import api from '../services/api.js';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      setCurrentUser(user);
      fetchUsers();
      if (user.role === 'admin') {
        fetchTrainers();
        fetchMessages();
      }
    }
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
        const userData = localStorage.getItem('user');
        const currentUser = JSON.parse(userData);
        
        if (currentUser.role === 'admin') {
          // Admin sees all regular users
          setUsers(data.data.filter(user => user.role === 'user'));
        } else if (currentUser.role === 'trainer') {
          // Trainer sees only assigned users
          setUsers(data.data.filter(user => 
            user.role === 'user' && user.assignedTrainer === currentUser.id
          ));
        }
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const fetchTrainers = async () => {
    try {
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      const response = await fetch('http://localhost:5000/api/users', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      
      const data = await response.json();
      if (data.success) {
        setTrainers(data.data.filter(user => user.role === 'trainer'));
      }
    } catch (error) {
      console.error('Error fetching trainers:', error);
    }
  };

  const assignTrainer = async (userId, trainerId) => {
    try {
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/users/${userId}/assign-trainer`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ trainerId })
      });
      
      const data = await response.json();
      if (data.success) {
        fetchUsers(); // Refresh users list
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to assign trainer');
    }
  };

  const fetchMessages = async () => {
    try {
      const userData = localStorage.getItem('user');
      if (!userData) {
        setError('Please login first');
        return;
      }
      
      const user = JSON.parse(userData);
      const response = await api.get('/messages', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      
      if (response.data.success) {
        setMessages(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setMessagesLoading(false);
    }
  };

  const handleMessageClick = async (message) => {
    setSelectedMessage(message);
    setShowMessageModal(true);
    
    // Update status to read if it's unread
    if (message.status === 'unread') {
      try {
        const userData = localStorage.getItem('user');
        const user = JSON.parse(userData);
        
        await api.put(`/messages/${message._id}/status`, 
          { status: 'read' },
          {
            headers: {
              'Authorization': `Bearer ${user.token}`
            }
          }
        );
        
        // Update local state
        setMessages(messages.map(m => 
          m._id === message._id ? { ...m, status: 'read' } : m
        ));
      } catch (error) {
        console.error('Error updating message status:', error);
      }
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
            <option value="trainer">Trainers</option>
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
          <div className="table-header" style={{
            gridTemplateColumns: currentUser?.role === 'admin' ? '2fr 2fr 1fr 1.5fr 1fr 1fr' : '2fr 2fr 1fr 1fr 1fr'
          }}>
            <div className="header-cell">User</div>
            <div className="header-cell">Email</div>
            <div className="header-cell">Role</div>
            {currentUser?.role === 'admin' && <div className="header-cell">Trainer</div>}
            <div className="header-cell">Joined</div>
            <div className="header-cell">Actions</div>
          </div>
          
          {filteredUsers.map(user => (
            <div key={user._id} className="table-row" style={{
              gridTemplateColumns: currentUser?.role === 'admin' ? '2fr 2fr 1fr 1.5fr 1fr 1fr' : '2fr 2fr 1fr 1fr 1fr'
            }}>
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
              {currentUser?.role === 'admin' && (
                <div className="cell">
                  <select
                    value={user.assignedTrainer || ''}
                    onChange={(e) => assignTrainer(user._id, e.target.value)}
                    className="trainer-select"
                  >
                    <option value="">No Trainer</option>
                    {trainers.map(trainer => (
                      <option key={trainer._id} value={trainer._id}>
                        {trainer.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="cell">
                {new Date(user.createdAt).toLocaleDateString()}
              </div>
              <div className="cell actions-cell">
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

        {currentUser?.role === 'admin' && (
          <div className="messages-section">
            <div className="header">
              <h2 className="title">Contact Messages</h2>
              <p className="subtitle">Messages from users</p>
            </div>

            {messagesLoading ? (
              <div className="loading">Loading messages...</div>
            ) : (
              <div className="messages-table">
                <div className="table-header">
                  <div className="header-cell">Name</div>
                  <div className="header-cell">Email</div>
                  <div className="header-cell">Subject</div>
                  <div className="header-cell">Date</div>
                  <div className="header-cell">Status</div>
                </div>
                
                {messages.map(message => (
                  <div 
                    key={message._id} 
                    className="table-row clickable" 
                    onClick={() => handleMessageClick(message)}
                  >
                    <div className="cell">{message.name}</div>
                    <div className="cell">{message.email}</div>
                    <div className="cell">{message.subject}</div>
                    <div className="cell">
                      {new Date(message.createdAt).toLocaleDateString()}
                    </div>
                    <div className="cell">
                      <span className={`status-badge ${message.status}`}>
                        {message.status}
                      </span>
                    </div>
                  </div>
                ))}
                
                {messages.length === 0 && (
                  <div className="no-messages">
                    No messages found.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {showMessageModal && selectedMessage && (
          <div className="modal-overlay" onClick={() => setShowMessageModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Message from {selectedMessage.name}</h3>
                <button 
                  className="close-btn" 
                  onClick={() => setShowMessageModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <p><strong>From:</strong> {selectedMessage.email}</p>
                <p><strong>Subject:</strong> {selectedMessage.subject}</p>
                <p><strong>Date:</strong> {new Date(selectedMessage.createdAt).toLocaleString()}</p>
                <div className="message-content">
                  <strong>Message:</strong>
                  <p>{selectedMessage.message}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </UserManagementStyled>
  );
};

export default UserManagement;