import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart, selectCartTotal } from '../store/cartSlice';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import './Cart.css';

const API_URL = 'http://localhost:5000';

export default function Cart() {
  const { items } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [loading, setLoading] = useState(false);

  const handleOrder = async () => {
    if (!user) { navigate('/login'); return; }
    if (!address.trim()) { toast.error('Please enter delivery address'); return; }
    setLoading(true);
    try {
      await API.post('/orders', { items: items.map((i) => ({ foodItem: i._id, quantity: i.quantity })), address, phone });
      dispatch(clearCart());
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to place order'); }
    finally { setLoading(false); }
  };

  if (items.length === 0) {
    return (<div className="page"><div className="container"><div className="empty-state"><FiShoppingBag style={{ fontSize: '3rem' }} /><h3>Your cart is empty</h3><p>Add some delicious items from our menu!</p><button className="btn btn-primary" onClick={() => navigate('/menu')}>Browse Menu</button></div></div></div>);
  }

  return (
    <div className="page"><div className="container"><h1 className="cart-title fade-in">Your Cart</h1><div className="cart-layout">
      <div className="cart-items fade-in">{items.map((item) => {
        const imgSrc = item.image ? (item.image.startsWith('http') ? item.image : `${API_URL}${item.image}`) : `https://placehold.co/80x80/1a1f35/f97316?text=${encodeURIComponent(item.name.charAt(0))}`;
        return (<div className="cart-item card" key={item._id}><img src={imgSrc} alt={item.name} className="cart-item-img" /><div className="cart-item-info"><h3>{item.name}</h3><p className="cart-item-price">₹{item.price}</p></div><div className="cart-item-qty"><button className="qty-btn" onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }))} disabled={item.quantity <= 1}><FiMinus /></button><span>{item.quantity}</span><button className="qty-btn" onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))}><FiPlus /></button></div><p className="cart-item-subtotal">₹{item.price * item.quantity}</p><button className="btn btn-ghost btn-icon" onClick={() => dispatch(removeFromCart(item._id))}><FiTrash2 /></button></div>);
      })}</div>
      <div className="cart-summary card fade-in"><h2>Order Summary</h2><div className="summary-row"><span>Subtotal</span><span>₹{total}</span></div><div className="summary-row"><span>Delivery</span><span className="free">FREE</span></div><div className="summary-row total"><span>Total</span><span>₹{total}</span></div><div className="form-group"><label className="form-label">Delivery Address *</label><input className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter delivery address" required /></div><div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" /></div><button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handleOrder} disabled={loading}>{loading ? 'Placing Order...' : `Place Order — ₹${total}`}</button></div>
    </div></div></div>
  );
}
