import { useState, useEffect } from 'react';
import { Search, Trash2, Gift, XCircle, Eye } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { getUsers, deleteUser, giveSubscription, revokeSubscription, getPlans } from '../services/api';
import './Users.css';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showGiveSubModal, setShowGiveSubModal] = useState(false);
    const [showRevokeModal, setShowRevokeModal] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    // Give subscription form state
    const [selectedPlanId, setSelectedPlanId] = useState('');
    const [durationMonths, setDurationMonths] = useState(1);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [usersData, plansData] = await Promise.all([
                getUsers(),
                getPlans()
            ]);
            setUsers(usersData);
            setPlans(plansData);
        } catch (error) {
            console.error('Error fetching data:', error);
            alert('Failed to fetch data. Make sure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async () => {
        try {
            setActionLoading(true);
            await deleteUser(selectedUser.id);
            setUsers(users.filter(u => u.id !== selectedUser.id));
            setShowDeleteModal(false);
            setSelectedUser(null);
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user: ' + (error.response?.data?.message || error.message));
        } finally {
            setActionLoading(false);
        }
    };

    const handleGiveSubscription = async (e) => {
        e.preventDefault();
        try {
            setActionLoading(true);
            await giveSubscription(selectedUser.id, parseInt(selectedPlanId), durationMonths);
            await fetchData(); // Refresh data
            setShowGiveSubModal(false);
            setSelectedUser(null);
            setSelectedPlanId('');
            setDurationMonths(1);
            alert('Subscription given successfully!');
        } catch (error) {
            console.error('Error giving subscription:', error);
            alert('Failed to give subscription: ' + (error.response?.data?.message || error.message));
        } finally {
            setActionLoading(false);
        }
    };

    const handleRevokeSubscription = async () => {
        try {
            setActionLoading(true);
            await revokeSubscription(selectedUser.id);
            await fetchData(); // Refresh data
            setShowRevokeModal(false);
            setSelectedUser(null);
            alert('Subscription revoked successfully!');
        } catch (error) {
            console.error('Error revoking subscription:', error);
            alert('Failed to revoke subscription: ' + (error.response?.data?.message || error.message));
        } finally {
            setActionLoading(false);
        }
    };

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="users-page">
            <div className="page-header">
                <div>
                    <h1 className="gradient-text">User Management</h1>
                    <p className="text-secondary">Manage users and subscriptions</p>
                </div>
            </div>

            <Card className="search-card">
                <div className="search-container">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by name, email, or role..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
            </Card>

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="text-secondary">Loading users...</p>
                </div>
            ) : (
                <Card className="table-card">
                    <div className="table-container">
                        <table className="users-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Age</th>
                                    <th>Gender</th>
                                    <th>City</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name || 'N/A'}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`role-badge ${user.role?.toLowerCase()}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>{user.age || 'N/A'}</td>
                                        <td>{user.gender || 'N/A'}</td>
                                        <td>{user.cityTown || 'N/A'}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="action-btn delete"
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setShowDeleteModal(true);
                                                    }}
                                                    title="Delete User"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <button
                                                    className="action-btn give"
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setShowGiveSubModal(true);
                                                    }}
                                                    title="Give Subscription"
                                                >
                                                    <Gift size={16} />
                                                </button>
                                                <button
                                                    className="action-btn revoke"
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setShowRevokeModal(true);
                                                    }}
                                                    title="Revoke Subscription"
                                                >
                                                    <XCircle size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredUsers.length === 0 && (
                            <div className="empty-state">
                                <p className="text-secondary">No users found</p>
                            </div>
                        )}
                    </div>
                </Card>
            )}

            {/* Delete User Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Delete User"
                size="small"
            >
                <p className="text-secondary mb-3">
                    Are you sure you want to delete user <strong>{selectedUser?.name}</strong>?
                    This action cannot be undone.
                </p>
                <div className="modal-actions">
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDeleteUser} loading={actionLoading}>
                        Delete
                    </Button>
                </div>
            </Modal>

            {/* Give Subscription Modal */}
            <Modal
                isOpen={showGiveSubModal}
                onClose={() => setShowGiveSubModal(false)}
                title="Give Subscription"
                size="medium"
            >
                <form onSubmit={handleGiveSubscription}>
                    <div className="form-group">
                        <label>User</label>
                        <input
                            type="text"
                            value={selectedUser?.name || ''}
                            disabled
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Select Plan *</label>
                        <select
                            value={selectedPlanId}
                            onChange={(e) => setSelectedPlanId(e.target.value)}
                            required
                            className="form-input"
                        >
                            <option value="">Choose a plan...</option>
                            {plans.map((plan) => (
                                <option key={plan.id} value={plan.id}>
                                    {plan.name} - ${plan.price} ({plan.durationMonths} months)
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Duration (Months) *</label>
                        <input
                            type="number"
                            min="1"
                            max="12"
                            value={durationMonths}
                            onChange={(e) => setDurationMonths(parseInt(e.target.value))}
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={() => setShowGiveSubModal(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="success" loading={actionLoading}>
                            Give Subscription
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Revoke Subscription Modal */}
            <Modal
                isOpen={showRevokeModal}
                onClose={() => setShowRevokeModal(false)}
                title="Revoke Subscription"
                size="small"
            >
                <p className="text-secondary mb-3">
                    Are you sure you want to revoke the subscription for <strong>{selectedUser?.name}</strong>?
                </p>
                <div className="modal-actions">
                    <Button variant="secondary" onClick={() => setShowRevokeModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleRevokeSubscription} loading={actionLoading}>
                        Revoke
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default Users;
