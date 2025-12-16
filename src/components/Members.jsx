import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // Check if user has trainer or admin role
      if (parsedUser.role !== 'trainer' && parsedUser.role !== 'admin') {
        navigate('/dashboard');
        return;
      }
    } else {
      navigate('/login');
      return;
    }

    fetchMembers();
  }, [navigate]);

  const fetchMembers = async () => {
    try {
      // Mock data for trainer's members
      // Fetch from actual API - no default data
      setMembers([]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching members:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '32px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '8px', color: '#333' }}>My Members</h1>
      <p style={{ fontSize: '1.1rem', marginBottom: '32px', opacity: 0.8 }}>Track your assigned members' progress</p>
      
      {members.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          No members assigned yet. Members will appear here after assignment.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {members.map((member) => (
          <div key={member.id} style={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: '#333' }}>{member.name}</h3>
            <div style={{ marginBottom: '12px' }}>
              <strong>Plan:</strong> {member.plan}
            </div>
            <div style={{ marginBottom: '12px' }}>
              <strong>Join Date:</strong> {member.joinDate}
            </div>
            <div style={{ marginBottom: '12px' }}>
              <strong>Status:</strong> 
              <span style={{ 
                color: member.status === 'Active' ? '#10B981' : '#EF4444',
                fontWeight: 'bold',
                marginLeft: '8px'
              }}>
                {member.status}
              </span>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <strong>Attendance:</strong> 
              <span style={{ 
                color: parseInt(member.attendance) > 80 ? '#10B981' : '#EF4444',
                fontWeight: 'bold',
                marginLeft: '8px'
              }}>
                {member.attendance}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{
                flex: 1,
                padding: '10px',
                backgroundColor: '#FF7443',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}>
                View Progress
              </button>
              <button style={{
                flex: 1,
                padding: '10px',
                backgroundColor: 'transparent',
                color: '#FF7443',
                border: '1px solid #FF7443',
                borderRadius: '6px',
                cursor: 'pointer'
              }}>
                Schedule Session
              </button>
            </div>
          </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Members;