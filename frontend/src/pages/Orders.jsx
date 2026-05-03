import { useState, useEffect } from 'react';
import API from '../api/axios';
import { FiPackage, FiClock, FiMapPin } from 'react-icons/fi';
import './Orders.css';

const statusColors = { Pending: 'badge-warning', Confirmed: 'badge-info', Preparing: 'badge-info', 'Out for Delivery': 'badge-accent', Delivered: 'badge-success', Cancelled: 'badge-danger' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchOrders = async () => {
      try { const { data } = await API.get('/orders/my-orders'); setOrders(data.data.orders); } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchOrders();
  }, []);
  if (loading) return <div className="page"><div className="loading-container"><div className="spinner"></div></div></div>;
  return (
    <div className="page"><div className="container"><h1 className="orders-title fade-in">My Orders</h1>
      {orders.length === 0 ? (<div className="empty-state"><FiPackage style={{ fontSize: '3rem' }} /><h3>No orders yet</h3><p>Place your first order from our menu!</p></div>) : (
        <div className="orders-list">{orders.map((order) => (<div className="order-card card fade-in" key={order._id}>
          <div className="order-header"><div><span className="order-id">#{order._id.slice(-8).toUpperCase()}</span><span className={`badge ${statusColors[order.status]}`}>{order.status}</span></div><span className="order-date"><FiClock /> {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span></div>
          <div className="order-items">{order.items.map((item, i) => (<div className="order-item" key={i}><span>{item.name} × {item.quantity}</span><span>₹{item.price * item.quantity}</span></div>))}</div>
          <div className="order-footer"><span className="order-address"><FiMapPin /> {order.address}</span><span className="order-total">Total: ₹{order.totalAmount}</span></div>
        </div>))}</div>
      )}
    </div></div>
  );
}
