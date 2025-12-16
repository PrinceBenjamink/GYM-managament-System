import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardStyled } from '../styles/Dashboard.js';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <DashboardStyled>
      <div className="dashboard-container">
        <header className="header">
          <div>
            <p className="subhead">Good Morning, {user.name}</p>
            <h1 className="title">Welcome Back 🎉</h1>
            <p className="lead">
              {user.role === 'admin' ? 'Manage your gym operations and users.' :
               user.role === 'trainer' ? 'Manage your members and training programs.' :
               'Track, fuel, and plan your fitness in one place.'}
            </p>
            <div style={{ marginTop: '0.5rem', padding: '0.25rem 0.75rem', backgroundColor: user.role === 'admin' || user.role === 'trainer' ? '#d4edda' : '#d1ecf1', color: user.role === 'admin' || user.role === 'trainer' ? '#155724' : '#0c5460', borderRadius: '20px', display: 'inline-block', fontSize: '0.875rem', fontWeight: 'bold' }}>
              {user.role ? user.role.toUpperCase() : 'MEMBER'}
            </div>
          </div>
          <div className="header-actions">
            <button className="accent-button">Start Workout</button>
          </div>
        </header>

        <div className="stats-grid">
          {getStatCards(user.role).map((item) => (
            <article key={item.label} className="stat-card">
              <div className="stat-icon">{item.icon}</div>
              <div>
                <div className="stat-label">{item.label}</div>
                <div className="stat-value">{item.value}</div>
                <div className="stat-sub">{item.sub}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="main-grid">
          <section className="card-large">
            <div className="section-header">
              <h3 className="section-title">Activity</h3>
              <span className="section-hint">This week</span>
            </div>
            <div className="chart-row">
              {activityData.map((d) => (
                <div key={d.day} className="chart-bar-wrap">
                  <div className="chart-bar" style={{ height: `${d.value}%` }} />
                  <span className="chart-label">{d.day}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="section-header">
              <h3 className="section-title">Monthly Progress</h3>
              <span className="section-hint">Goal: 10 sessions</span>
            </div>
            <div className="radial-wrap">
              <div className="radial-outer">
                <div className="radial-inner">
                  <span className="radial-value">80%</span>
                  <span className="radial-text">of goal</span>
                </div>
              </div>
              <p className="helper-text">You have achieved 80% of your goal this month.</p>
            </div>
          </section>

          <section className="card">
            <div className="section-header">
              <h3 className="section-title">Your Goals</h3>
            </div>
            <ul className="goal-list">
              {goals.map((goal) => (
                <li key={goal.title} className="goal-item">
                  <div>
                    <div className="goal-title">{goal.title}</div>
                    <div className="goal-meta">{goal.meta}</div>
                  </div>
                  <span className="goal-tag">{goal.status}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="lower-grid">
          <section className="card">
            <div className="section-header">
              <h3 className="section-title">Recommended Trainer</h3>
            </div>
            <div className="trainer-grid">
              {trainers.map((t) => (
                <article key={t.name} className="trainer-card">
                  <img src={t.image} alt={t.name} className="trainer-avatar" />
                  <div>
                    <div className="trainer-name">{t.name}</div>
                    <div className="trainer-role">{t.role}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="section-header">
              <h3 className="section-title">Featured Diet Menu</h3>
            </div>
            <div className="diet-card">
              <div>
                <div className="diet-title">Breakfast</div>
                <div className="diet-text">Oats, eggs, berries, almonds.</div>
              </div>
              <button className="accent-button">View Plan</button>
            </div>
          </section>

          <section className="card">
            <div className="section-header">
              <h3 className="section-title">Scheduled</h3>
            </div>
            <ul className="schedule-list">
              {scheduled.map((item) => (
                <li key={item.title} className="schedule-item">
                  <div>
                    <div className="schedule-title">{item.title}</div>
                    <div className="schedule-time">{item.time}</div>
                  </div>
                  <span className="schedule-tag">{item.type}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </DashboardStyled>
  );
};

const getStatCards = (role) => {
  switch (role) {
    case 'admin':
      return [
        { icon: '👥', label: 'Total Users', value: '156', sub: 'Active members' },
        { icon: '📋', label: 'Active Plans', value: '12', sub: 'Subscription plans' },
        { icon: '💰', label: 'Revenue', value: '$15,420', sub: 'This month' },
        { icon: '📊', label: 'Reports', value: '8', sub: 'Generated today' }
      ];
    case 'trainer':
      return [
        { icon: '👥', label: 'My Members', value: '24', sub: 'Active clients' },
        { icon: '📋', label: 'Plans', value: '5', sub: 'Training programs' },
        { icon: '🏋️', label: 'Sessions', value: '6', sub: 'Today' },
        { icon: '📈', label: 'Attendance', value: '85%', sub: 'This week' }
      ];
    case 'member':
    default:
      return [
        { icon: '🔥', label: 'Calories', value: '1,450 kcal', sub: 'Today' },
        { icon: '👟', label: 'Steps', value: '8,230', sub: 'Goal: 10k' },
        { icon: '💧', label: 'Water', value: '2.1 L', sub: 'Goal: 3.0 L' },
        { icon: '❤️', label: 'Heart Rate', value: '78 bpm', sub: 'Resting' }
      ];
  }
};

const activityData = [
  { day: 'Mon', value: 60 },
  { day: 'Tue', value: 80 },
  { day: 'Wed', value: 55 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 70 },
  { day: 'Sat', value: 40 },
  { day: 'Sun', value: 65 }
];

const goals = [
  { title: 'Running', meta: '5 km • Pace 6:00', status: 'On Track' },
  { title: 'Sleeping', meta: 'Target 8h/night', status: 'Improve' },
  { title: 'Weight Loss', meta: 'Lose 3 kg this month', status: 'On Track' }
];

const trainers = [
  {
    name: 'Alexis Brown',
    role: 'HIIT & Mobility',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Jordan Lee',
    role: 'Strength Coach',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=401&q=80'
  }
];

const scheduled = [
  { title: 'Cycling Class', time: 'Today • 6:00 PM', type: 'Cardio' },
  { title: 'Pilates', time: 'Tomorrow • 7:30 AM', type: 'Core' }
];

export default Dashboard;