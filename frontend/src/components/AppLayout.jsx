import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, UserCog, LogOut, BriefcaseBusiness } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = [
    { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/employees', label: 'Employees', icon: Users },
    { to: '/departments', label: 'Departments', icon: Building2 },
    ...(user?.role === 'ADMIN' ? [{ to: '/users', label: 'User access', icon: UserCog }] : [])
  ];

  async function handleLogout() {
    try { await logout(); } finally { navigate('/login'); }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><BriefcaseBusiness size={20}/></span><span>WorkForce<span className="brand-dot">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18}/><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="profile-mini"><div className="avatar">{user?.fullName?.slice(0, 1)?.toUpperCase()}</div><div className="profile-text"><strong>{user?.fullName}</strong><span>{user?.role}</span></div></div>
          <button className="logout-button" onClick={handleLogout}><LogOut size={17}/> Sign out</button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div><span className="topbar-kicker">PEOPLE OPERATIONS</span><strong>Employee workspace</strong></div><div className="topbar-right"><span className="online-dot"/> System operational <div className="avatar small">{user?.fullName?.slice(0, 1)?.toUpperCase()}</div></div></header>
        <div className="page-content"><Outlet/></div>
      </main>
    </div>
  );
}
