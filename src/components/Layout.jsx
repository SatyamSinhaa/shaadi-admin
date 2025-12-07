import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CreditCard } from 'lucide-react';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <aside className="sidebar glass">
                <div className="sidebar-header">
                    <h1 className="gradient-text">Admin Panel</h1>
                    <p className="text-muted">Shaadi Backend</p>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        <Users size={20} />
                        <span>Users</span>
                    </NavLink>

                    <NavLink to="/plans" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        <CreditCard size={20} />
                        <span>Plans</span>
                    </NavLink>
                </nav>
            </aside>

            <main className="main-content">
                <div className="content-wrapper">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
