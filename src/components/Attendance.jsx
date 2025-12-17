import { useState, useEffect } from 'react';
import { AttendanceStyled } from '../styles/Attendance.js';
import api from '../services/api.js';

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCheckInForm, setShowCheckInForm] = useState(false);
  const [newCheckIn, setNewCheckIn] = useState({ userId: '', userName: '', checkInTime: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (users.length > 0) {
      fetchAttendance();
    }
  }, [selectedDate, users]);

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
        // Initialize attendance data with all users
        const attendanceRecords = data.data.map(user => ({
          id: user._id,
          userName: user.name,
          userId: user._id,
          checkIn: '',
          checkOut: '',
          status: 'absent'
        }));
        setAttendanceData(attendanceRecords);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to fetch users');
      console.error('Error fetching users:', error);
    }
  };

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const userData = localStorage.getItem('user');
      if (!userData || users.length === 0) {
        setLoading(false);
        return;
      }
      
      const user = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/attendance?date=${selectedDate}`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      
      const data = await response.json();
      
      // Create attendance records for all users
      const attendanceRecords = users.map(user => {
        const attendanceRecord = data.success && data.data ? 
          data.data.find(att => att.userId._id === user._id || att.userId === user._id) : null;
        
        return {
          id: user._id,
          userName: user.name,
          userId: user._id,
          checkIn: attendanceRecord?.checkInTime ? 
            new Date(attendanceRecord.checkInTime).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) : '',
          checkOut: attendanceRecord?.checkOutTime ? 
            new Date(attendanceRecord.checkOutTime).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) : '',
          status: attendanceRecord?.checkOutTime ? 'present' : 
                 (attendanceRecord?.checkInTime ? 'active' : 'absent')
        };
      });
      
      setAttendanceData(attendanceRecords);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch attendance data');
      setLoading(false);
    }
  };

  const handleCheckIn = async (userId, userName) => {
    try {
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      
      const response = await fetch('http://localhost:5000/api/attendance/checkin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          userId,
          date: selectedDate,
          checkInTime: new Date().toISOString()
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        fetchAttendance();
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to check in');
      console.error('Error checking in:', error);
    }
  };

  const handleCheckOut = async (userId) => {
    try {
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      
      const response = await fetch('http://localhost:5000/api/attendance/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          userId,
          date: selectedDate,
          checkOutTime: new Date().toISOString()
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        fetchAttendance();
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to check out');
      console.error('Error checking out:', error);
    }
  };

  const handleManualCheckIn = async () => {
    if (!newCheckIn.userName || !newCheckIn.checkInTime) return;
    
    try {
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData);
      
      const checkInDateTime = new Date(`${selectedDate}T${newCheckIn.checkInTime}:00`);
      
      const response = await fetch('http://localhost:5000/api/attendance/checkin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          userId: newCheckIn.userId,
          date: selectedDate,
          checkInTime: checkInDateTime.toISOString()
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        fetchAttendance();
        setNewCheckIn({ userId: '', userName: '', checkInTime: '' });
        setShowCheckInForm(false);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to add manual check-in');
      console.error('Error with manual check-in:', error);
    }
  };

  const filteredData = attendanceData.filter(record =>
    record.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.userId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    present: attendanceData.filter(r => r.status === 'present').length,
    active: attendanceData.filter(r => r.status === 'active').length,
    absent: attendanceData.filter(r => r.status === 'absent').length,
    total: attendanceData.length
  };

  if (loading) {
    return (
      <AttendanceStyled>
        <div className="loading">Loading attendance data...</div>
      </AttendanceStyled>
    );
  }

  return (
    <AttendanceStyled>
      <div className="header">
        <h1 className="title">Attendance Management</h1>
        <p className="subtitle">Track and manage member attendance</p>
        {error && <div style={{ color: '#ef4444', marginTop: '10px' }}>{error}</div>}
      </div>

      <div className="controls">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="date-input"
        />
        <input
          type="text"
          placeholder="Search members..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button 
          className="button primary"
          onClick={() => setShowCheckInForm(!showCheckInForm)}
        >
          + Manual Check-In
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card present">
          <div className="stat-value">{stats.present}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card active">
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">Currently Active</div>
        </div>
        <div className="stat-card absent">
          <div className="stat-value">{stats.absent}</div>
          <div className="stat-label">Absent</div>
        </div>
        <div className="stat-card total">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Members</div>
        </div>
      </div>

      {showCheckInForm && (
        <div className="form-container">
          <h3 className="form-title">Manual Check-In</h3>
          <div className="form-row">
            <select
              value={newCheckIn.userName}
              onChange={(e) => {
                const selectedUser = users.find(user => user.name === e.target.value);
                setNewCheckIn({
                  ...newCheckIn, 
                  userName: e.target.value,
                  userId: selectedUser ? selectedUser._id : ''
                });
              }}
              className="input"
            >
              <option value="">Select Member</option>
              {users.map(user => (
                <option key={user._id} value={user.name}>{user.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="User ID (optional)"
              value={newCheckIn.userId}
              onChange={(e) => setNewCheckIn({...newCheckIn, userId: e.target.value})}
              className="input"
            />
            <input
              type="time"
              value={newCheckIn.checkInTime}
              onChange={(e) => setNewCheckIn({...newCheckIn, checkInTime: e.target.value})}
              className="input"
            />
          </div>
          <div className="form-actions">
            <button className="button primary" onClick={handleManualCheckIn}>
              Add Check-In
            </button>
            <button className="button secondary" onClick={() => setShowCheckInForm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="attendance-table">
        <div className="table-header">
          <div className="header-cell">Member</div>
          <div className="header-cell">Check-In</div>
          <div className="header-cell">Check-Out</div>
          <div className="header-cell">Status</div>
          <div className="header-cell">Actions</div>
        </div>

        {filteredData.map(record => (
          <div key={record.id} className="table-row">
            <div className="cell member-cell">
              <div className="member-avatar">
                {record.userName.charAt(0).toUpperCase()}
              </div>
              <div className="member-info">
                <div className="member-name">{record.userName}</div>
                <div className="member-id">{record.userId}</div>
              </div>
            </div>
            <div className="cell">
              {record.checkIn || (
                <button 
                  className="button small primary"
                  onClick={() => handleCheckIn(record.userId, record.userName)}
                >
                  Check In
                </button>
              )}
            </div>
            <div className="cell">
              {record.checkOut || (
                record.checkIn && (
                  <button 
                    className="button small secondary"
                    onClick={() => handleCheckOut(record.userId)}
                  >
                    Check Out
                  </button>
                )
              )}
            </div>
            <div className="cell">
              <span className={`status-badge ${record.status}`}>
                {record.status}
              </span>
            </div>
            <div className="cell actions-cell">
              <button className="button small danger">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="empty-state">
          <div className="empty-emoji">📋</div>
          <h3>No attendance records found</h3>
          <p>No members match your search criteria for {selectedDate}</p>
        </div>
      )}
    </AttendanceStyled>
  );
};

export default Attendance;