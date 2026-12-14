export default function StatCard({ label, value, helper, icon: Icon, tone = 'blue' }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div className="stat-label">{label}</div><div className="stat-value">{value ?? '—'}</div><div className="stat-helper">{helper}</div></article>;
}
