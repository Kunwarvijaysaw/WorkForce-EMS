import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getApiError } from '../services/api';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try { await login(form); navigate('/'); }
    catch (err) { setError(getApiError(err)); }
    finally { setBusy(false); }
  }

  return <div className="login-screen">
    <div className="login-decoration"><div className="decoration-orb orb-one"/><div className="decoration-orb orb-two"/><div className="login-brand"><span className="brand-mark"><BriefcaseBusiness/></span> WorkForce<span className="brand-dot">.</span></div><div className="login-pitch"><span className="eyebrow light">PEOPLE. PROCESS. PROGRESS.</span><h1>Great teams<br/>build great work.</h1><p>A clearer view of your people, all in one place.</p></div><div className="login-footer">WorkForce People Operations Platform</div></div>
    <div className="login-panel"><form className="login-form" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h2>Sign in to your workspace</h2><p className="muted">Enter your work credentials to continue.</p>
      {error && <div className="alert-error" role="alert">{error}</div>}
      <label>Email address</label><div className="input-wrap"><Mail size={18}/><input type="email" autoComplete="username" placeholder="you@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div>
      <label>Password</label><div className="input-wrap"><LockKeyhole size={18}/><input type="password" autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/></div>
      <button className="primary-button full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button><p className="login-note">Access is provisioned by your system administrator.</p>
    </form></div>
  </div>;
}
