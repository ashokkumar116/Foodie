import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { selectCartCount } from '../../store/cartSlice';
import { FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { MdRestaurantMenu } from 'react-icons/md';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const cartCount = useSelector(selectCartCount);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    setMobileOpen(false);
  };

  const isAdmin = user?.role === 'admin';
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <MdRestaurantMenu className="brand-icon" />
          <span>Foodie</span>
        </Link>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/menu" className={isActive('/menu') ? 'active' : ''} onClick={() => setMobileOpen(false)}>Menu</Link>
          {user && !isAdmin && <Link to="/orders" className={isActive('/orders') ? 'active' : ''} onClick={() => setMobileOpen(false)}>My Orders</Link>}
          {isAdmin && <Link to="/admin/dashboard" className={location.pathname.startsWith('/admin') ? 'active' : ''} onClick={() => setMobileOpen(false)}>Dashboard</Link>}
        </div>
        <div className={`navbar-actions ${mobileOpen ? 'open' : ''}`}>
          {user ? (
            <>
              {!isAdmin && (
                <Link to="/cart" className="cart-btn" onClick={() => setMobileOpen(false)}>
                  <FiShoppingCart />
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
              )}
              <div className="user-info"><FiUser /><span>{user.name}</span></div>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}><FiLogOut /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm" onClick={() => setMobileOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
