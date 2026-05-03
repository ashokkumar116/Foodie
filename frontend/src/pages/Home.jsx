import { Link } from 'react-router-dom';
import { FiArrowRight, FiTruck, FiClock, FiShield } from 'react-icons/fi';
import { MdFastfood } from 'react-icons/md';
import './Home.css';

const features = [
  { icon: <MdFastfood />, title: 'Fresh Food', desc: 'Prepared with premium ingredients by top chefs' },
  { icon: <FiTruck />, title: 'Fast Delivery', desc: 'Hot food delivered to your doorstep in minutes' },
  { icon: <FiClock />, title: '24/7 Service', desc: 'Order anytime, we are always ready to serve' },
  { icon: <FiShield />, title: 'Secure Payment', desc: 'Safe and encrypted payment processing' },
];

const categories = ['Pizza', 'Burger', 'Sushi', 'Indian', 'Chinese', 'Pasta', 'Desserts', 'Drinks', 'Salads'];

export default function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content fade-in">
            <span className="hero-tag">🔥 #1 Food Delivery App</span>
            <h1 className="hero-title">Delicious Food,<br /><span className="gradient-text">Delivered Fast</span></h1>
            <p className="hero-desc">Discover the best restaurants and cafes in your area. Order from a wide selection of cuisines and enjoy fast delivery right to your door.</p>
            <div className="hero-actions"><Link to="/menu" className="btn btn-primary btn-lg">Explore Menu <FiArrowRight /></Link><Link to="/signup" className="btn btn-secondary btn-lg">Get Started</Link></div>
            <div className="hero-stats"><div className="stat"><strong>500+</strong><span>Food Items</span></div><div className="stat"><strong>10k+</strong><span>Happy Customers</span></div><div className="stat"><strong>4.9</strong><span>App Rating</span></div></div>
          </div>
          <div className="hero-visual fade-in"><div className="hero-glow"></div><div className="hero-emoji-grid"><span className="float-emoji e1">🍕</span><span className="float-emoji e2">🍔</span><span className="float-emoji e3">🍣</span><span className="float-emoji e4">🍰</span><span className="float-emoji e5">🥗</span><span className="float-emoji e6">🍜</span></div></div>
        </div>
      </section>
      <section className="categories-section">
        <div className="container"><h2 className="section-title">Browse by Category</h2><div className="categories-grid">{categories.map((cat) => (<Link to={`/menu?category=${cat}`} className="category-card card" key={cat}><span className="category-emoji">{cat === 'Pizza' ? '🍕' : cat === 'Burger' ? '🍔' : cat === 'Sushi' ? '🍣' : cat === 'Indian' ? '🍛' : cat === 'Chinese' ? '🍜' : cat === 'Pasta' ? '🍝' : cat === 'Desserts' ? '🍰' : cat === 'Drinks' ? '🥤' : '🥗'}</span><span className="category-name">{cat}</span></Link>))}</div></div>
      </section>
      <section className="features-section">
        <div className="container"><h2 className="section-title">Why Choose Foodie?</h2><div className="grid grid-4">{features.map((f, i) => (<div className="feature-card card fade-in" key={i}><div className="feature-icon">{f.icon}</div><h3>{f.title}</h3><p>{f.desc}</p></div>))}</div></div>
      </section>
    </div>
  );
}
