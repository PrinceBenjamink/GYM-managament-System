import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getPlans, createPlan, updatePlan, deletePlan } from '../services/planApi.js';
import { PlansStyled } from '../styles/Plans.js';
import api from '../services/api.js';

const Plans = () => {
  const { colors } = useTheme();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [editingPlan, setEditingPlan] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlan, setNewPlan] = useState({ name: '', price: '', features: [''] });
  
  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const data = await getPlans();
      setPlans(data);
    } catch (error) {
      toast.error('Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  const getRoleContent = () => {
    if (!user) {
      return {
        title: 'Membership Plans',
        description: 'Choose the perfect plan for your fitness journey'
      };
    }
    
    switch (user.role) {
      case 'admin':
        return {
          title: 'Manage Plans',
          description: 'Create and manage all membership plans'
        };
      case 'trainer':
        return {
          title: 'Training Plans',
          description: 'Manage your training programs and client plans'
        };
      case 'member':
      default:
        return {
          title: 'Your Plans',
          description: 'View your current membership and available upgrades'
        };
    }
  };
  
  const content = getRoleContent();

  const handleEdit = (planId) => {
    const plan = plans.find(p => p._id === planId);
    setEditingPlan({ ...plan });
  };

  const handleSave = async () => {
    try {
      await updatePlan(editingPlan._id, {
        name: editingPlan.name,
        price: editingPlan.price,
        features: editingPlan.features
      });
      toast.success('Plan updated successfully');
      fetchPlans();
      setEditingPlan(null);
    } catch (error) {
      toast.error('Failed to update plan');
    }
  };

  const handleDelete = async (planId) => {
    try {
      await deletePlan(planId);
      toast.success('Plan deleted successfully');
      fetchPlans();
    } catch (error) {
      toast.error('Failed to delete plan');
    }
  };

  const handleAddPlan = async () => {
    try {
      await createPlan(newPlan);
      toast.success('Plan created successfully');
      fetchPlans();
      setNewPlan({ name: '', price: '', features: [''] });
      setShowAddForm(false);
    } catch (error) {
      toast.error('Failed to create plan');
    }
  };

  const addFeature = () => {
    if (editingPlan) {
      setEditingPlan({ ...editingPlan, features: [...editingPlan.features, ''] });
    } else {
      setNewPlan({ ...newPlan, features: [...newPlan.features, ''] });
    }
  };

  const handleSelectPlan = async (planId) => {
    if (!user) {
      toast.error('Please login to select a plan');
      return;
    }
    
    try {
      const response = await api.put(`/users/${user.id}/plan`, { planId });
      if (response.data.success) {
        toast.success('Plan selected successfully!');
        // Update user data in localStorage
        const updatedUser = { ...user, membershipPlan: response.data.data.membershipPlan };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        window.dispatchEvent(new Event('userUpdate'));
      }
    } catch (error) {
      toast.error('Failed to select plan');
    }
  };

  const removeFeature = (index) => {
    if (editingPlan) {
      setEditingPlan({ ...editingPlan, features: editingPlan.features.filter((_, i) => i !== index) });
    } else {
      setNewPlan({ ...newPlan, features: newPlan.features.filter((_, i) => i !== index) });
    }
  };
  
  return (
    <PlansStyled colors={colors}>
      <div className="container">
        <div className="header">
          <h1 className="title">{content.title}</h1>
          <p className="description">{content.description}</p>
        </div>
      
      {user?.role === 'admin' && (
        <button
          onClick={() => setShowAddForm(true)}
          className="add-button"
        >
          + Add New Plan
        </button>
      )}

      {loading ? (
        <div className="loading">Loading plans...</div>
      ) : (
        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div key={plan._id || index} className="plan-card">
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-price">{plan.price}</p>
              <ul className="features-list">
                {plan.features.map((feature, i) => (
                  <li key={i} className="feature-item">
                    {feature}
                  </li>
                ))}
              </ul>
              {user?.role === 'admin' ? (
                <div className="action-buttons">
                  <button
                    onClick={() => handleEdit(plan._id)}
                    className="edit-button"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(plan._id)}
                    className="delete-button"
                  >
                    Delete
                  </button>
                </div>
              ) : (
                user ? (
                  <button
                    onClick={() => handleSelectPlan(plan._id)}
                    className="join-button"
                  >
                    Select Plan
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="join-button"
                  >
                    Join Now
                  </Link>
                )
              )}
            </div>
          ))}
        </div>
      )}

      {/* Edit Plan Modal */}
      {editingPlan && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">Edit Plan</h3>
            <input
              value={editingPlan.name}
              onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
              placeholder="Plan Name"
              className="form-input"
            />
            <input
              value={editingPlan.price}
              onChange={(e) => setEditingPlan({ ...editingPlan, price: e.target.value })}
              placeholder="Price"
              className="form-input"
            />
            <div className="features-section">
              <label className="features-label">Features:</label>
              {editingPlan.features.map((feature, i) => (
                <div key={i} className="feature-input-group">
                  <input
                    value={feature}
                    onChange={(e) => {
                      const newFeatures = [...editingPlan.features];
                      newFeatures[i] = e.target.value;
                      setEditingPlan({ ...editingPlan, features: newFeatures });
                    }}
                    className="feature-input"
                  />
                  <button
                    onClick={() => removeFeature(i)}
                    className="remove-feature-button"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={addFeature}
                className="add-feature-button"
              >
                Add Feature
              </button>
            </div>
            <div className="modal-buttons">
              <button
                onClick={handleSave}
                className="save-button"
              >
                Save
              </button>
              <button
                onClick={() => setEditingPlan(null)}
                className="cancel-button"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Plan Modal */}
      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">Add New Plan</h3>
            <input
              value={newPlan.name}
              onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
              placeholder="Plan Name"
              className="form-input"
            />
            <input
              value={newPlan.price}
              onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
              placeholder="Price (e.g., $29/month)"
              className="form-input"
            />
            <div className="features-section">
              <label className="features-label">Features:</label>
              {newPlan.features.map((feature, i) => (
                <div key={i} className="feature-input-group">
                  <input
                    value={feature}
                    onChange={(e) => {
                      const newFeatures = [...newPlan.features];
                      newFeatures[i] = e.target.value;
                      setNewPlan({ ...newPlan, features: newFeatures });
                    }}
                    placeholder="Feature description"
                    className="feature-input"
                  />
                  <button
                    onClick={() => removeFeature(i)}
                    className="remove-feature-button"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={addFeature}
                className="add-feature-button"
              >
                Add Feature
              </button>
            </div>
            <div className="modal-buttons">
              <button
                onClick={handleAddPlan}
                className="save-button"
              >
                Add Plan
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewPlan({ name: '', price: '', features: [''] });
                }}
                className="cancel-button"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </PlansStyled>
  );
};

export default Plans;