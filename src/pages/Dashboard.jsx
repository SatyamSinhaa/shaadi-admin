import { useState, useEffect } from 'react';
import { Users as UsersIcon, UserCheck, Award } from 'lucide-react';
import Card from '../components/Card';
import { getStats } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalAdmins: 0,
        totalSubscriptions: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const data = await getStats();
            setStats(data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            title: 'Total Users',
            value: stats.totalUsers,
            icon: UsersIcon,
            gradient: 'var(--primary-gradient)',
            color: '#667eea',
        },
        {
            title: 'Total Admins',
            value: stats.totalAdmins,
            icon: UserCheck,
            gradient: 'var(--secondary-gradient)',
            color: '#f093fb',
        },
        {
            title: 'Active Subscriptions',
            value: stats.totalSubscriptions,
            icon: Award,
            gradient: 'var(--success-gradient)',
            color: '#4facfe',
        },
    ];

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1 className="gradient-text">Dashboard</h1>
                <p className="text-secondary">Welcome to the admin panel</p>
            </div>

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="text-secondary">Loading statistics...</p>
                </div>
            ) : (
                <div className="stats-grid">
                    {statCards.map((stat, index) => (
                        <Card key={index} hover className="stat-card">
                            <div className="stat-icon" style={{ background: stat.gradient }}>
                                <stat.icon size={28} color="white" />
                            </div>
                            <div className="stat-content">
                                <h3 className="stat-title text-secondary">{stat.title}</h3>
                                <p className="stat-value" style={{ color: stat.color }}>
                                    {stat.value}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
