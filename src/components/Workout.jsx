import { useState, useEffect } from 'react';
import api from '../services/api.js';

const Workout = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWorkout, setNewWorkout] = useState({
    date: new Date().toISOString().split('T')[0],
    exercises: [{ name: '', sets: '', reps: '', weight: '', duration: '' }],
    notes: ''
  });


  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchWorkouts();

  }, []);



  const fetchWorkouts = async () => {
    try {
      const userData = localStorage.getItem('user');
      const user = userData ? JSON.parse(userData) : null;
      
      const params = new URLSearchParams();
      if (user) {
        params.append('userId', user.id || user._id);
        params.append('role', user.role);
      }
      
      const response = await api.get(`/workouts?${params.toString()}`);
      if (response.data.success) {
        // Filter out completed workouts for regular users
        let filteredWorkouts = response.data.data;
        if (user && user.role === 'user') {
          filteredWorkouts = response.data.data.filter(workout => !workout.isCompleted);
        }
        setWorkouts(filteredWorkouts);
      } else {
        setError('Failed to fetch workouts');
      }
    } catch (error) {
      console.error('Error fetching workouts:', error);
      setError('Error fetching workouts: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteWorkout = async (workoutId) => {
    try {
      const response = await api.put(`/workouts/${workoutId}/complete`, {
        userId: user.id || user._id
      });
      if (response.data.success) {
        // Remove completed workout from user's view
        setWorkouts(workouts.filter(workout => workout._id !== workoutId));
      } else {
        setError('Failed to complete workout');
      }
    } catch (error) {
      setError('Failed to complete workout');
      console.error('Error completing workout:', error);
    }
  };

  const handleRemoveWorkout = async (workoutId) => {
    if (!window.confirm('Are you sure you want to remove this workout?')) {
      return;
    }
    try {
      const response = await api.delete(`/workouts/${workoutId}`);
      if (response.data.success) {
        setWorkouts(workouts.filter(workout => workout._id !== workoutId));
      } else {
        setError('Failed to remove workout');
      }
    } catch (error) {
      setError('Failed to remove workout');
      console.error('Error removing workout:', error);
    }
  };

  const handleAddWorkout = async () => {
    try {
      const workoutData = {
        ...newWorkout,
        trainer: user?.id || user?._id
      };
      const response = await api.post('/workouts', workoutData);
      if (response.data.success) {
        setWorkouts([response.data.data, ...workouts]);
        setShowAddForm(false);
        setNewWorkout({
          date: new Date().toISOString().split('T')[0],
          exercises: [{ name: '', sets: '', reps: '', weight: '', duration: '' }],
          notes: ''
        });
      }
    } catch (error) {
      setError('Failed to add workout');
      console.error('Error adding workout:', error);
    }
  };

  const addExercise = () => {
    setNewWorkout({
      ...newWorkout,
      exercises: [...newWorkout.exercises, { name: '', sets: '', reps: '', weight: '', duration: '' }]
    });
  };

  const removeExercise = (index) => {
    setNewWorkout({
      ...newWorkout,
      exercises: newWorkout.exercises.filter((_, i) => i !== index)
    });
  };

  const updateExercise = (index, field, value) => {
    const updatedExercises = [...newWorkout.exercises];
    updatedExercises[index][field] = value;
    setNewWorkout({ ...newWorkout, exercises: updatedExercises });
  };



  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: screenSize.width <= 480 ? '80px 10px 10px' : screenSize.width <= 768 ? '90px 15px 15px' : '100px 20px 20px'
  };

  const headerStyle = {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    padding: screenSize.width <= 480 ? '20px' : screenSize.width <= 768 ? '30px' : '40px',
    borderRadius: screenSize.width <= 480 ? '15px' : '25px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
    marginBottom: screenSize.width <= 480 ? '30px' : '50px',
    textAlign: 'center'
  };

  const titleStyle = {
    fontSize: screenSize.width <= 480 ? '2rem' : screenSize.width <= 768 ? '2.5rem' : '3rem',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '15px',
    textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
  };

  const buttonStyle = {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
    marginBottom: '20px'
  };

  const formStyle = {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    padding: '30px',
    borderRadius: '20px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
    marginBottom: '40px'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    marginBottom: '15px'
  };

  const workoutCardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: screenSize.width <= 480 ? '20px' : screenSize.width <= 768 ? '25px' : '30px',
    borderRadius: screenSize.width <= 480 ? '15px' : '25px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    marginBottom: '25px',
    transition: 'all 0.3s ease'
  };

  const exerciseCardStyle = {
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '15px',
    border: '1px solid #e2e8f0'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: screenSize.width <= 480 ? '1fr' : screenSize.width <= 768 ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: screenSize.width <= 480 ? '15px' : '20px',
    marginBottom: screenSize.width <= 480 ? '30px' : '40px'
  };

  const statCardStyle = {
    background: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: '30px',
    borderRadius: '20px',
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    transition: 'all 0.3s ease'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '1.2rem', color: '#64748b' }}>
          Loading workouts...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={containerStyle}>
        <div style={{ color: '#ef4444', textAlign: 'center', padding: '2rem', background: 'rgba(255, 255, 255, 0.9)', borderRadius: '20px', margin: '20px' }}>
          {error}
        </div>
      </div>
    );
  }

  const totalWorkouts = workouts.length;
  const totalExercises = workouts.reduce((sum, workout) => sum + workout.exercises.length, 0);
  const thisWeekWorkouts = workouts.filter(w => {
    const workoutDate = new Date(w.date || w.createdAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return workoutDate >= weekAgo;
  }).length;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>My Workouts</h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.1rem', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>Track your fitness journey</p>
        {(user?.role === 'admin' || user?.role === 'trainer') && (
          <button
            onClick={() => setShowAddForm(true)}
            style={{
              ...buttonStyle,
              marginTop: '20px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px) scale(1.05)';
              e.target.style.boxShadow = '0 15px 40px rgba(59, 130, 246, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
            }}
          >
            + Add New Workout
          </button>
        )}
      </div>

      {showAddForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: screenSize.width <= 480 ? '10px' : '20px' }}>
          <div style={{ background: 'white', padding: screenSize.width <= 480 ? '20px' : '30px', borderRadius: screenSize.width <= 480 ? '15px' : '20px', maxWidth: screenSize.width <= 480 ? '95vw' : '600px', width: '100%', maxHeight: '90vh', overflow: 'auto' }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b' }}>Add New Workout</h3>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: '#1e293b', fontWeight: '600' }}>Date</label>
              <input type="date" value={newWorkout.date} onChange={(e) => setNewWorkout({ ...newWorkout, date: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#1e293b', fontWeight: '600' }}>Exercises</label>
              {newWorkout.exercises.map((exercise, index) => (
                <div key={index} style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', marginBottom: '10px' }}>
                  <input placeholder="Exercise Name" value={exercise.name} onChange={(e) => updateExercise(index, 'name', e.target.value)} style={{ ...inputStyle, marginBottom: '10px' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <input placeholder="Sets" type="number" value={exercise.sets} onChange={(e) => updateExercise(index, 'sets', e.target.value)} style={inputStyle} />
                    <input placeholder="Reps" type="number" value={exercise.reps} onChange={(e) => updateExercise(index, 'reps', e.target.value)} style={inputStyle} />
                    <input placeholder="Weight (kg)" type="number" value={exercise.weight} onChange={(e) => updateExercise(index, 'weight', e.target.value)} style={inputStyle} />
                    <input placeholder="Duration (min)" type="number" value={exercise.duration} onChange={(e) => updateExercise(index, 'duration', e.target.value)} style={inputStyle} />
                  </div>
                  {newWorkout.exercises.length > 1 && (
                    <button onClick={() => removeExercise(index)} style={{ padding: '8px 16px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '10px' }}>Remove</button>
                  )}
                </div>
              ))}
              <button onClick={addExercise} style={{ padding: '10px 20px', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>+ Add Exercise</button>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: '#1e293b', fontWeight: '600' }}>Notes</label>
              <textarea value={newWorkout.notes} onChange={(e) => setNewWorkout({ ...newWorkout, notes: e.target.value })} style={{ ...inputStyle, minHeight: '80px' }} placeholder="Add any notes..." />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleAddWorkout} style={{ flex: 1, padding: '12px', background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Add Workout</button>
              <button onClick={() => setShowAddForm(false)} style={{ flex: 1, padding: '12px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '8px', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>{totalWorkouts}</div>
          <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1rem', fontWeight: '500' }}>Total Workouts</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '8px', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>{totalExercises}</div>
          <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1rem', fontWeight: '500' }}>Total Exercises</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '8px', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>{thisWeekWorkouts}</div>
          <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1rem', fontWeight: '500' }}>This Week</div>
        </div>
      </div>
      


      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: screenSize.width <= 768 ? '1fr' : screenSize.width <= 1024 ? 'repeat(auto-fit, minmax(300px, 1fr))' : 'repeat(auto-fit, minmax(350px, 1fr))', 
        gap: screenSize.width <= 480 ? '15px' : '25px' 
      }}>
        {workouts.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(20px)', padding: '60px', borderRadius: '25px', color: 'rgba(255, 255, 255, 0.9)' }}>
            <div style={{ fontSize: '4rem', marginBottom: '25px' }}>💪</div>
            <h3 style={{ color: '#ffffff', marginBottom: '15px', fontSize: '1.8rem', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>No workouts assigned yet!</h3>
            <p style={{ fontSize: '1.1rem', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>Your trainer will assign workouts for you to complete.</p>
          </div>
        ) : (
          workouts.map((workout) => (
            <div key={workout._id} style={{ ...workoutCardStyle, marginBottom: '0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ color: '#1e293b', margin: 0, fontSize: '1.4rem' }}>🏋️ Workout - {new Date(workout.date || workout.createdAt).toLocaleDateString('en-GB')}</h3>
                <span style={{ background: '#f0f9ff', color: '#0369a1', padding: '5px 12px', borderRadius: '20px', fontSize: '0.875rem' }}>
                  {workout.exercises.length} exercises
                </span>
              </div>
              

              {workout.trainer && <p style={{ color: '#64748b', marginBottom: '15px' }}><strong>Trainer:</strong> {workout.trainer.name}</p>}
              
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#1e293b', marginBottom: '15px' }}>Exercises:</h4>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {workout.exercises.map((exercise, index) => (
                    <div key={index} style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: '600', color: '#1e293b', marginBottom: '5px' }}>{exercise.name}</div>
                      <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                        {exercise.sets} sets × {exercise.reps} reps
                        {exercise.weight && ` @ ${exercise.weight}kg`}
                        {exercise.duration && ` • ${exercise.duration} min`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {workout.notes && (
                <div style={{ background: '#fffbeb', padding: '15px', borderRadius: '8px', border: '1px solid #fbbf24' }}>
                  <h4 style={{ color: '#92400e', marginBottom: '5px' }}>📝 Notes:</h4>
                  <p style={{ color: '#92400e', margin: 0 }}>{workout.notes}</p>
                </div>
              )}
              
              {workout.completedBy && workout.completedBy.length > 0 && (
                <div style={{ background: '#f0f9ff', padding: '15px', borderRadius: '8px', border: '1px solid #0ea5e9', marginTop: '15px' }}>
                  <h4 style={{ color: '#0369a1', marginBottom: '10px' }}>✅ Completed by:</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {workout.completedBy.map((completion, index) => (
                      <span key={index} style={{ background: '#10b981', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.875rem' }}>
                        {completion.user?.name || 'User'}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div style={{ marginTop: '15px', textAlign: 'center' }}>
                {(user?.role === 'admin' || user?.role === 'trainer') ? (
                  <button 
                    onClick={() => handleRemoveWorkout(workout._id)}
                    style={{
                      padding: '10px 20px',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    🗑️ Remove Workout
                  </button>
                ) : (
                  !workout.isCompleted ? (
                    <button 
                      onClick={() => handleCompleteWorkout(workout._id)}
                      style={{
                        padding: '10px 20px',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      ✅ Mark as Completed
                    </button>
                  ) : (
                    <div style={{ padding: '10px 20px', background: '#10b981', color: 'white', borderRadius: '8px', fontWeight: '600' }}>
                      ✅ Completed
                    </div>
                  )
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Workout;