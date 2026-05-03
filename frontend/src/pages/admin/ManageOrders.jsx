import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Sidebar from '../../components/layout/Sidebar';
import toast from 'react-hot-toast';
import { FiClock } from 'react-icons/fi';
import './Admin.css';

const STATUSES = ['All', 'Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
const statusColors = {
  Pending: 'badge-warning', Confirmed: 'badge-info', Preparing: 'badge-info',
  'Out for Delivery': 'badge-accent', Delivered: 'badge-success', Cancelled: 'badge-danger',
};

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const fetchOrders = async () => {
    try {
      const params = filter !== 'All' ? { status: filter } : {};
      const { data } = await API.get('/orders', { params });
      setOrders(data.data.orders);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/orders/${id}/status`, { status });
      toast.success('Order status updated');
      fetchOrders();
    } catch (err) { toast.error('Failed to update status'); }
  };

  if (loading) return <div className="admin-layout"><Sidebar /><div className="admin-content"><div className="loading-container"><div className="spinner"></div></div></div></div>;

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content">
        <div className="admin-toolbar fade-in">
          <h1 className="admin-title" style={{ marginBottom: 0 }}>Manage Orders</h1>
          <select className="form-select" style={{ width: 200 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="table-container fade-in">
          <table>
            <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Update</th></tr></thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="order-id">#{order._id.slice(-8).toUpperCase()}</td>
                  <td>{order.user?.name || 'N/A'}<br /><span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.user?.email}</span></td>
                  <td>{order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}</td>
                  <td style={{ fontWeight: 700, color: 'var(--accent)' }}>₹{order.totalAmount}</td>
                  <td><span className={`badge ${statusColors[order.status]}`}>{order.status}</span></td>
                  <td><span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: '0.82rem' }}><FiClock />{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span></td>
                  <td>
                    <select className="status-select" value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                      {STATUSES.filter((s) => s !== 'All').map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
