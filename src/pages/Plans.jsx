import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { getPlans, createPlan, updatePlan, deletePlan } from '../services/api';
import './Plans.css';

const Plans = () => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        durationMonths: 1,
        price: 0,
        isPublished: false,
        isAddon: false,
        chatLimit: 10,
    });

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            setLoading(true);
            const data = await getPlans();
            setPlans(data);
        } catch (error) {
            console.error('Error fetching plans:', error);
            alert('Failed to fetch plans. Make sure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            durationMonths: 1,
            price: 0,
            isPublished: false,
            isAddon: false,
            chatLimit: 10,
        });
    };

    const handleCreatePlan = async (e) => {
        e.preventDefault();
        try {
            setActionLoading(true);
            await createPlan(formData);
            await fetchPlans();
            setShowCreateModal(false);
            resetForm();
            alert('Plan created successfully!');
        } catch (error) {
            console.error('Error creating plan:', error);
            alert('Failed to create plan: ' + (error.response?.data?.error || error.message));
        } finally {
            setActionLoading(false);
        }
    };

    const handleUpdatePlan = async (e) => {
        e.preventDefault();
        try {
            setActionLoading(true);
            await updatePlan(selectedPlan.id, formData);
            await fetchPlans();
            setShowEditModal(false);
            setSelectedPlan(null);
            resetForm();
            alert('Plan updated successfully!');
        } catch (error) {
            console.error('Error updating plan:', error);
            alert('Failed to update plan: ' + (error.response?.data?.error || error.message));
        } finally {
            setActionLoading(false);
        }
    };

    const handleDeletePlan = async () => {
        try {
            setActionLoading(true);
            await deletePlan(selectedPlan.id);
            setPlans(plans.filter(p => p.id !== selectedPlan.id));
            setShowDeleteModal(false);
            setSelectedPlan(null);
            alert('Plan deleted successfully!');
        } catch (error) {
            console.error('Error deleting plan:', error);
            alert('Failed to delete plan: ' + (error.response?.data?.error || error.message));
        } finally {
            setActionLoading(false);
        }
    };

    const openEditModal = (plan) => {
        setSelectedPlan(plan);
        setFormData({
            name: plan.name,
            durationMonths: plan.durationMonths,
            price: plan.price,
            isPublished: plan.isPublished,
            isAddon: plan.isAddon,
            chatLimit: plan.chatLimit,
        });
        setShowEditModal(true);
    };

    return (
        <div className="plans-page">
            <div className="page-header">
                <div>
                    <h1 className="gradient-text">Plan Management</h1>
                    <p className="text-secondary">Create and manage subscription plans</p>
                </div>
                <Button onClick={() => setShowCreateModal(true)}>
                    <Plus size={20} />
                    Create Plan
                </Button>
            </div>

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="text-secondary">Loading plans...</p>
                </div>
            ) : (
                <div className="plans-grid">
                    {plans.map((plan) => (
                        <Card key={plan.id} hover className="plan-card">
                            <div className="plan-header">
                                <h3>{plan.name}</h3>
                                <div className="plan-badges">
                                    {plan.isPublished ? (
                                        <span className="badge published">
                                            <Eye size={14} />
                                            Published
                                        </span>
                                    ) : (
                                        <span className="badge unpublished">
                                            <EyeOff size={14} />
                                            Unpublished
                                        </span>
                                    )}
                                    {plan.isAddon && (
                                        <span className="badge addon">Add-on</span>
                                    )}
                                </div>
                            </div>

                            <div className="plan-details">
                                <div className="detail-item">
                                    <span className="detail-label">Price</span>
                                    <span className="detail-value price">${plan.price}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Duration</span>
                                    <span className="detail-value">{plan.durationMonths} months</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Chat Limit</span>
                                    <span className="detail-value">{plan.chatLimit} users</span>
                                </div>
                            </div>

                            <div className="plan-actions">
                                <Button variant="secondary" onClick={() => openEditModal(plan)}>
                                    <Edit2 size={16} />
                                    Edit
                                </Button>
                                <Button
                                    variant="danger"
                                    onClick={() => {
                                        setSelectedPlan(plan);
                                        setShowDeleteModal(true);
                                    }}
                                >
                                    <Trash2 size={16} />
                                    Delete
                                </Button>
                            </div>
                        </Card>
                    ))}

                    {plans.length === 0 && (
                        <div className="empty-state">
                            <p className="text-secondary">No plans found. Create your first plan!</p>
                        </div>
                    )}
                </div>
            )}

            {/* Create Plan Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                title="Create New Plan"
                size="medium"
            >
                <form onSubmit={handleCreatePlan}>
                    <div className="form-group">
                        <label>Plan Name *</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="form-input"
                            placeholder="e.g., Premium 3 Months"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Duration (Months) *</label>
                            <input
                                type="number"
                                min="1"
                                value={formData.durationMonths}
                                onChange={(e) => setFormData({ ...formData, durationMonths: parseInt(e.target.value) })}
                                required
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label>Price ($) *</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                required
                                className="form-input"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Chat Limit *</label>
                        <input
                            type="number"
                            min="1"
                            value={formData.chatLimit}
                            onChange={(e) => setFormData({ ...formData, chatLimit: parseInt(e.target.value) })}
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={formData.isPublished}
                                onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                                className="checkbox-input"
                            />
                            <span>Published (visible to users)</span>
                        </label>
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={formData.isAddon}
                                onChange={(e) => setFormData({ ...formData, isAddon: e.target.checked })}
                                className="checkbox-input"
                            />
                            <span>Add-on Plan</span>
                        </label>
                    </div>

                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={() => {
                            setShowCreateModal(false);
                            resetForm();
                        }}>
                            Cancel
                        </Button>
                        <Button type="submit" loading={actionLoading}>
                            Create Plan
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Edit Plan Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    setSelectedPlan(null);
                    resetForm();
                }}
                title="Edit Plan"
                size="medium"
            >
                <form onSubmit={handleUpdatePlan}>
                    <div className="form-group">
                        <label>Plan Name *</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Duration (Months) *</label>
                            <input
                                type="number"
                                min="1"
                                value={formData.durationMonths}
                                onChange={(e) => setFormData({ ...formData, durationMonths: parseInt(e.target.value) })}
                                required
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label>Price ($) *</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                required
                                className="form-input"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Chat Limit *</label>
                        <input
                            type="number"
                            min="1"
                            value={formData.chatLimit}
                            onChange={(e) => setFormData({ ...formData, chatLimit: parseInt(e.target.value) })}
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={formData.isPublished}
                                onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                                className="checkbox-input"
                            />
                            <span>Published (visible to users)</span>
                        </label>
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={formData.isAddon}
                                onChange={(e) => setFormData({ ...formData, isAddon: e.target.checked })}
                                className="checkbox-input"
                            />
                            <span>Add-on Plan</span>
                        </label>
                    </div>

                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={() => {
                            setShowEditModal(false);
                            setSelectedPlan(null);
                            resetForm();
                        }}>
                            Cancel
                        </Button>
                        <Button type="submit" loading={actionLoading}>
                            Update Plan
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Delete Plan Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedPlan(null);
                }}
                title="Delete Plan"
                size="small"
            >
                <p className="text-secondary mb-3">
                    Are you sure you want to delete the plan <strong>{selectedPlan?.name}</strong>?
                    This action cannot be undone.
                </p>
                <div className="modal-actions">
                    <Button variant="secondary" onClick={() => {
                        setShowDeleteModal(false);
                        setSelectedPlan(null);
                    }}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDeletePlan} loading={actionLoading}>
                        Delete
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default Plans;
