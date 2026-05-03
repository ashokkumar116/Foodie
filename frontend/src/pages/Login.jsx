import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../store/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';
import './Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((s) => s.auth);
  useEffect(() => { if (user) navigate(user.role === 'admin' ? '/admin/dashboard' : '/menu'); }, [user, navigate]);
  useEffect(() => { dispatch(clearError()); }, [dispatch]);
  const handleSubmit = (e) => { e.preventDefault(); dispatch(login(form)); };
  return (
    <div className="page auth-page">
      <div className="auth-card fade-in">
        <div className="auth-header"><h1>Welcome Back</h1><p>Sign in to your account</p></div>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label"><FiMail /> Email</label><input className="form-input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></div>
          <div className="form-group"><label className="form-label"><FiLock /> Password</label><input className="form-input" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" /></div>
          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>{loading ? 'Signing in...' : <><FiLogIn /> Sign In</>}</button>
        </form>
        <p className="auth-footer">Don't have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}
