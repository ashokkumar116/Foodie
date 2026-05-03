import { useState, useEffect, useCallback } from 'react';
import API from '../api/axios';
import useDebounce from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import FoodCard from '../components/FoodCard';
import { useSearchParams } from 'react-router-dom';
import { FiFilter } from 'react-icons/fi';
import './Menu.css';

const CATEGORIES = ['All', 'Pizza', 'Burger', 'Sushi', 'Indian', 'Chinese', 'Pasta', 'Desserts', 'Drinks', 'Salads'];
const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating_desc', label: 'Rating: High to Low' },
  { value: 'name_asc', label: 'Name: A-Z' },
];

export default function Menu() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState('');
  const [foods, setFoods] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalItems: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 300);

  const fetchFoods = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (category !== 'All') params.category = category;
      if (sort) params.sort = sort;
      const { data } = await API.get('/foods', { params });
      setFoods(data.data.foods);
      setPagination(data.data.pagination);
    } catch (err) { console.error('Failed to fetch foods:', err); }
    finally { setLoading(false); }
  }, [debouncedSearch, category, sort, page]);

  useEffect(() => { setPage(1); }, [debouncedSearch, category, sort]);
  useEffect(() => { fetchFoods(); }, [fetchFoods]);

  return (
    <div className="page"><div className="container">
      <div className="menu-header fade-in"><h1>Our Menu</h1><p>Discover dishes crafted with love and premium ingredients</p></div>
      <div className="menu-controls fade-in">
        <SearchBar value={search} onChange={setSearch} />
        <div className="menu-filters">
          <div className="filter-group"><FiFilter /><select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>{SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></div>
        </div>
      </div>
      <div className="category-tabs fade-in">{CATEGORIES.map((cat) => (<button key={cat} className={`category-tab ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>{cat}</button>))}</div>
      {loading ? (<div className="loading-container"><div className="spinner"></div></div>) : foods.length === 0 ? (<div className="empty-state"><h3>No food items found</h3><p>Try adjusting your search or filters</p></div>) : (
        <><p className="results-count">{pagination.totalItems} items found</p><div className="grid grid-4">{foods.map((food) => <FoodCard key={food._id} food={food} />)}</div>
          {pagination.totalPages > 1 && (<div className="pagination"><button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>{Array.from({ length: pagination.totalPages }, (_, i) => (<button key={i + 1} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>))}<button disabled={page >= pagination.totalPages} onClick={() => setPage(page + 1)}>Next</button></div>)}
        </>
      )}
    </div></div>
  );
}
