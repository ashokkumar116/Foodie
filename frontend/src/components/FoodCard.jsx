import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { FiStar, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './FoodCard.css';

const API_URL = 'http://localhost:5000';

export default function FoodCard({ food }) {
  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(addToCart(food));
    toast.success(`${food.name} added to cart!`);
  };
  const imgSrc = food.image
    ? (food.image.startsWith('http') ? food.image : `${API_URL}${food.image}`)
    : `https://placehold.co/400x260/1a1f35/f97316?text=${encodeURIComponent(food.name)}`;

  return (
    <div className="food-card card fade-in">
      <div className="food-card-img"><img src={imgSrc} alt={food.name} loading="lazy" /><span className="food-card-category badge badge-accent">{food.category}</span></div>
      <div className="food-card-body">
        <h3 className="food-card-name">{food.name}</h3>
        <p className="food-card-desc">{food.description}</p>
        <div className="food-card-meta"><span className="food-card-price">₹{food.price}</span><span className="food-card-rating"><FiStar className="star-icon" /> {food.rating.toFixed(1)}</span></div>
        <button className="btn btn-primary btn-sm food-card-btn" onClick={handleAdd} disabled={!food.isAvailable}>{food.isAvailable ? <><FiPlus /> Add to Cart</> : 'Unavailable'}</button>
      </div>
    </div>
  );
}
