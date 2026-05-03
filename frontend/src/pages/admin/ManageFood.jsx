import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Sidebar from '../../components/layout/Sidebar';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import './Admin.css';

const CATEGORIES = ['Pizza', 'Burger', 'Sushi', 'Indian', 'Chinese', 'Pasta', 'Desserts', 'Drinks', 'Salads'];
const emptyForm = { name: '', description: '', price: '', category: 'Pizza', rating: '', isAvailable: true };
const API_URL = 'http://localhost:5000';

export default function ManageFood() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchFoods = async () => {
    try {
      const { data } = await API.get('/foods?limit=100');
      setFoods(data.data.foods);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchFoods(); }, []);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setImage(null); setShowModal(true); };
  const openEdit = (food) => {
    setEditing(food._id);
    setForm({ name: food.name, description: food.description, price: food.price, category: food.category, rating: food.rating, isAvailable: food.isAvailable });
    setImage(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (image) fd.append('image', image);

    try {
      if (editing) {
        await API.put(`/foods/${editing}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Food item updated!');
      } else {
        await API.post('/foods', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Food item created!');
      }
      setShowModal(false);
      fetchFoods();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to save'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this food item?')) return;
    try {
      await API.delete(`/foods/${id}`);
      toast.success('Food item deleted');
      fetchFoods();
    } catch (err) { toast.error('Failed to delete'); }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <div className="admin-layout"><Sidebar /><div className="admin-content"><div className="loading-container"><div className="spinner"></div></div></div></div>;

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content">
        <div className="admin-toolbar fade-in">
          <h1 className="admin-title" style={{ marginBottom: 0 }}>Manage Food Items</h1>
          <button className="btn btn-primary" onClick={openAdd}><FiPlus /> Add Food Item</button>
        </div>

        <div className="table-container fade-in">
          <table>
            <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Rating</th><th>Available</th><th>Actions</th></tr></thead>
            <tbody>
              {foods.map((food) => (
                <tr key={food._id}>
                  <td><img src={food.image ? `${API_URL}${food.image}` : `https://placehold.co/50x50/1a1f35/f97316?text=${food.name.charAt(0)}`} alt="" className="food-table-img" /></td>
                  <td>{food.name}</td>
                  <td><span className="badge badge-accent">{food.category}</span></td>
                  <td>₹{food.price}</td>
                  <td>⭐ {food.rating}</td>
                  <td><span className={`badge ${food.isAvailable ? 'badge-success' : 'badge-danger'}`}>{food.isAvailable ? 'Yes' : 'No'}</span></td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-ghost btn-sm" onClick={() => openEdit(food)}><FiEdit2 /></button>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(food._id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editing ? 'Edit Food Item' : 'Add Food Item'}</h2>
                <button className="modal-close" onClick={() => setShowModal(false)}><FiX /></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group"><label className="form-label">Name *</label><input className="form-input" required value={form.name} onChange={update('name')} /></div>
                <div className="form-group"><label className="form-label">Description *</label><textarea className="form-input form-textarea" required value={form.description} onChange={update('description')} /></div>
                <div className="grid grid-2">
                  <div className="form-group"><label className="form-label">Price (₹) *</label><input className="form-input" type="number" min="0" required value={form.price} onChange={update('price')} /></div>
                  <div className="form-group"><label className="form-label">Category *</label>
                    <select className="form-select" value={form.category} onChange={update('category')}>{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
                  </div>
                </div>
                <div className="grid grid-2">
                  <div className="form-group"><label className="form-label">Rating (0-5)</label><input className="form-input" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={update('rating')} /></div>
                  <div className="form-group"><label className="form-label">Available</label>
                    <select className="form-select" value={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.value === 'true' })}><option value="true">Yes</option><option value="false">No</option></select>
                  </div>
                </div>
                <div className="form-group"><label className="form-label">Image</label><input className="form-input" type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} /></div>
                <button className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={saving}>{saving ? 'Saving...' : editing ? 'Update Item' : 'Create Item'}</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
