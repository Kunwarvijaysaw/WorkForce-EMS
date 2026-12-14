import { useEffect, useState } from 'react';
import { ArrowUpRight, Building2, UserCheck, UserMinus, Users, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import api, { getApiError } from '../services/api';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/dashboard/stats').then(({data})=>setStats(data.data)).catch(err=>setError(getApiError(err))); }, []);
  return <div>
    <div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Good day. <span className="heading-muted">Here's your people snapshot.</span></h1><p>Track your workforce and keep your organization moving.</p></div><Link className="primary-button" to="/employees">Manage employees <ArrowUpRight size={17}/></Link></div>
    {error && <div className="alert-error">{error}</div>}
    <div className="stats-grid">
      <StatCard label="Total employees" value={stats?.total} helper="Across your organization" icon={Users} tone="blue"/>
      <StatCard label="Active employees" value={stats?.active} helper="Currently working" icon={UserCheck} tone="green"/>
      <StatCard label="On leave" value={stats?.onLeave} helper="Temporarily away" icon={CalendarDays} tone="amber"/>
      <StatCard label="Departments" value={stats?.departments} helper="Active departments" icon={Building2} tone="violet"/>
    </div>
    <section className="content-card department-card"><div className="card-heading"><div><h3>Employees by department</h3><p>Workforce distribution across teams</p></div><Link to="/departments" className="text-link">View departments <ArrowUpRight size={15}/></Link></div>
      {!stats ? <div className="empty-state">Loading department data…</div> : stats.byDepartment?.length ? <div className="department-list">{stats.byDepartment.map((item,index)=>{const pct=stats.total?Math.round(item.count/stats.total*100):0;return <div className="department-row" key={item.department}><div className="department-row-top"><span><i className={`department-dot dot-${index%5}`}/>{item.department}</span><strong>{item.count} <small>({pct}%)</small></strong></div><div className="progress-track"><div className={`progress-fill fill-${index%5}`} style={{width:`${pct}%`}}/></div></div>})}</div> : <div className="empty-state"><UserMinus size={26}/><strong>No employee data yet</strong><span>Add employees to see your workforce distribution.</span><Link to="/employees" className="text-link">Add your first employee</Link></div>}
    </section>
  </div>;
}
