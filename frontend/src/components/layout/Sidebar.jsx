import { NavLink } from 'react-router-dom';
import { FiGrid, FiShoppingBag, FiPackage, FiBarChart2 } from 'react-icons/fi';
import './Sidebar.css';

const links = [
  { to: '/admin/dashboard', icon: <FiGrid />, label: 'Dashboard' },
  { to: '/admin/foods', icon: <FiShoppingBag />, label: 'Manage Food' },
  { to: '/admin/orders', icon: <FiPackage />, label: 'Manage Orders' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header"><FiBarChart2 className="sidebar-icon" /><span>Admin Panel</span></div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            {link.icon}<span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
