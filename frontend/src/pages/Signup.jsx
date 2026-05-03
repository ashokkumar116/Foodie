import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signup, clearError } from '../store/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiMapPin, FiPhone, FiUserPlus } from 'react-icons/fi';
import './Auth.css';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', phone: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((s) => s.auth);
  useEffect(() => { if (user) navigate('/menu'); }, [user, navigate]);
  useEffect(() => { dispatch(clearError()); }, [dispatch]);
  const handleSubmit = (e) => { e.preventDefault(); dispatch(signup(form)); };
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  return (
    <div className="page auth-page">
      <div className="auth-card fade-in">
        <div className="auth-header"><h1>Create Account</h1><p>Join Foodie and start ordering</p></div>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label"><FiUser /> Name</label><input className="form-input" type="text" required value={form.name} onChange={update('name')} placeholder="John Doe" /></div>
          <div className="form-group"><label className="form-label"><FiMail /> Email</label><input className="form-input" type="email" required value={form.email} onChange={update('email')} placeholder="you@example.com" /></div>
          <div className="form-group"><label className="form-label"><FiLock /> Password</label><input className="form-input" type="password" required minLength={6} value={form.password} onChange={update('password')} placeholder="Min 6 characters" /></div>
          <div className="form-group"><label className="form-label"><FiMapPin /> Address</label><input className="form-input" type="text" value={form.address} onChange={update('address')} placeholder="Your delivery address" /></div>
          <div className="form-group"><label className="form-label"><FiPhone /> Phone</label><input className="form-input" type="tel" value={form.phone} onChange={update('phone')} placeholder="Phone number" /></div>
          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>{loading ? 'Creating account...' : <><FiUserPlus /> Create Account</>}</button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
}
