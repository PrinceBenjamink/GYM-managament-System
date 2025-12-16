import { useState, useEffect } from 'react';
import api from '../services/api.js';

const Workout = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [newWorkout, setNewWorkout] = useState({
    exercises: [{ name: '', sets: '', reps: '', weight: '', duration: '' }],
    notes: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const response = await api.get('/workouts');
      if (response.data.success) {
        setWorkouts(response.data.data);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const workoutData = {
        ...newWorkout,
        exercises: newWorkout.exercises.filter(ex => ex.name.trim() !== '')
      };
      const response = await api.post('/workouts', workoutData);
      if (response.data.success) {
        setShowForm(false);
        setNewWorkout({
          exercises: [{ name: '', sets: '', reps: '', weight: '', duration: '' }],
          notes: '',
          date: new Date().toISOString().split('T')[0]
        });
        fetchWorkouts();
      }
    } catch (error) {
      console.error('Error creating workout:', error);
      setError('Error creating workout: ' + error.message);
    }
  };

  const addExercise = () => {
    setNewWorkout({
      ...newWorkout,
      exercises: [...newWorkout.exercises, { name: '', sets: '', reps: '', weight: '', duration: '' }]
    });
  };

  const removeExercise = (index) => {
    const updatedExercises = newWorkout.exercises.filter((_, i) => i !== index);
    setNewWorkout({ ...newWorkout, exercises: updatedExercises });
  };

  const updateExercise = (index, field, value) => {
    const updatedExercises = newWorkout.exercises.map((exercise, i) =>
      i === index ? { ...exercise, [field]: value } : exercise
    );
    setNewWorkout({ ...newWorkout, exercises: updatedExercises });
  };

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.95)), url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    padding: '100px 20px 20px'
  };

  const headerStyle = {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    padding: '30px',
    borderRadius: '20px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
    marginBottom: '40px',
    textAlign: 'center'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: '10px'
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
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    padding: '25px',
    borderRadius: '20px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px',
    transition: 'transform 0.3s ease'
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  };

  const statCardStyle = {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    padding: '25px',
    borderRadius: '20px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
    textAlign: 'center'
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
        <p style={{ color: '#64748b', fontSize: '1rem' }}>Track your fitness journey</p>
      </div>

      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>{totalWorkouts}</div>
          <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Total Workouts</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>{totalExercises}</div>
          <div style={{ color: '#64748b', fontSize: '0.9rem' }}>Total Exercises</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>{thisWeekWorkouts}</div>
          <div style={{ color: '#64748b', fontSize: '0.9rem' }}>This Week</div>
        </div>
      </div>
      
      <button 
        style={buttonStyle} 
        onClick={() => setShowForm(!showForm)}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
        }}
      >
        {showForm ? 'Cancel' : '+ Add New Workout'}
      </button>

      {showForm && (
        <form style={formStyle} onSubmit={handleSubmit}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '20px' }}>New Workout</h3>
          
          <input
            style={inputStyle}
            type="date"
            value={newWorkout.date}
            onChange={(e) => setNewWorkout({ ...newWorkout, date: e.target.value })}
          />
          
          {newWorkout.exercises.map((exercise, index) => (
            <div key={index} style={exerciseCardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h4 style={{ color: '#1e293b', margin: 0 }}>Exercise {index + 1}</h4>
                {newWorkout.exercises.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExercise(index)}
                    style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', padding: '5px 10px', cursor: 'pointer' }}
                  >
                    Remove
                  </button>
                )}
              </div>
              <input
                style={inputStyle}
                type="text"
                placeholder="Exercise name (e.g., Push-ups, Squats)"
                value={exercise.name}
                onChange={(e) => updateExercise(index, 'name', e.target.value)}
                required
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
                <input
                  style={inputStyle}
                  type="number"
                  placeholder="Sets"
                  value={exercise.sets}
                  onChange={(e) => updateExercise(index, 'sets', e.target.value)}
                  required
                />
                <input
                  style={inputStyle}
                  type="number"
                  placeholder="Reps"
                  value={exercise.reps}
                  onChange={(e) => updateExercise(index, 'reps', e.target.value)}
                  required
                />
                <input
                  style={inputStyle}
                  type="number"
                  placeholder="Weight (kg)"
                  value={exercise.weight}
                  onChange={(e) => updateExercise(index, 'weight', e.target.value)}
                />
                <input
                  style={inputStyle}
                  type="number"
                  placeholder="Duration (min)"
                  value={exercise.duration}
                  onChange={(e) => updateExercise(index, 'duration', e.target.value)}
                />
              </div>
            </div>
          ))}
          
          <button 
            type="button" 
            onClick={addExercise} 
            style={{ ...buttonStyle, background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)' }}
          >
            + Add Exercise
          </button>
          
          <textarea
            style={{ ...inputStyle, height: '100px', resize: 'vertical' }}
            placeholder="Workout notes (optional)"
            value={newWorkout.notes}
            onChange={(e) => setNewWorkout({ ...newWorkout, notes: e.target.value })}
          />
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={buttonStyle}>
              💾 Save Workout
            </button>
            <button 
              type="button" 
              onClick={() => setShowForm(false)}
              style={{ ...buttonStyle, background: '#6b7280', boxShadow: '0 8px 25px rgba(107, 114, 128, 0.3)' }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div>
        {workouts.length === 0 ? (
          <div style={{ textAlign: 'center', background: 'rgba(255, 255, 255, 0.9)', padding: '40px', borderRadius: '20px', color: '#64748b' }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>💪</div>
            <h3 style={{ color: '#1e293b', marginBottom: '10px' }}>No workouts yet!</h3>
            <p>Start your fitness journey by adding your first workout.</p>
          </div>
        ) : (
          workouts.map((workout) => (
            <div key={workout._id} style={workoutCardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ color: '#1e293b', margin: 0 }}>🏋️ Workout - {new Date(workout.date || workout.createdAt).toLocaleDateString()}</h3>
                <span style={{ background: '#f0f9ff', color: '#0369a1', padding: '5px 12px', borderRadius: '20px', fontSize: '0.875rem' }}>
                  {workout.exercises.length} exercises
                </span>
              </div>
              
              {workout.user && <p style={{ color: '#64748b', marginBottom: '5px' }}><strong>User:</strong> {workout.user.name}</p>}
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
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Workout;