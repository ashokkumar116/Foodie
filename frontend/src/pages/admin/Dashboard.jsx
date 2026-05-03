import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { FiPackage, FiTrendingUp, FiDollarSign, FiClock } from 'react-icons/fi';
import Sidebar from '../../components/layout/Sidebar';
import './Admin.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const chartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } } },
  scales: {
    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
  },
};

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [ordersData, setOrdersData] = useState(null);
  const [topSelling, setTopSelling] = useState(null);
  const [revenue, setRevenue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [s, o, t, r] = await Promise.all([
          API.get('/analytics/summary'),
          API.get('/analytics/orders-over-time'),
          API.get('/analytics/top-selling'),
          API.get('/analytics/revenue'),
        ]);
        setSummary(s.data.data);
        setOrdersData(o.data.data);
        setTopSelling(t.data.data);
        setRevenue(r.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchAll();
  }, []);

  if (loading) return <div className="admin-layout"><Sidebar /><div className="admin-content"><div className="loading-container"><div className="spinner"></div></div></div></div>;

  const statCards = [
    { icon: <FiPackage />, label: 'Total Orders', value: summary?.totalOrders || 0, color: 'var(--info)' },
    { icon: <FiClock />, label: 'Today\'s Orders', value: summary?.todayOrders || 0, color: 'var(--accent)' },
    { icon: <FiDollarSign />, label: 'Total Revenue', value: `₹${(summary?.totalRevenue || 0).toLocaleString()}`, color: 'var(--success)' },
    { icon: <FiTrendingUp />, label: 'Pending Orders', value: summary?.pendingOrders || 0, color: 'var(--warning)' },
  ];

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content">
        <h1 className="admin-title fade-in">Dashboard</h1>
        <div className="stats-grid fade-in">
          {statCards.map((s, i) => (
            <div className="stat-card card" key={i}>
              <div className="stat-icon" style={{ background: `${s.color}15`, color: s.color }}>{s.icon}</div>
              <div><p className="stat-label">{s.label}</p><p className="stat-value">{s.value}</p></div>
            </div>
          ))}
        </div>

        <div className="charts-grid fade-in">
          <div className="chart-card card">
            <h3>Orders Over Time</h3>
            <div className="chart-wrapper">
              {ordersData && <Line data={{
                labels: ordersData.labels.map((d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })),
                datasets: [{
                  label: 'Orders', data: ordersData.orders,
                  borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.1)',
                  fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#f97316',
                }],
              }} options={chartOptions} />}
            </div>
          </div>

          <div className="chart-card card">
            <h3>Top Selling Items</h3>
            <div className="chart-wrapper">
              {topSelling && <Bar data={{
                labels: topSelling.labels,
                datasets: [{
                  label: 'Quantity Sold', data: topSelling.quantities,
                  backgroundColor: ['#f97316', '#fb923c', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#38bdf8', '#4ade80', '#e879f9'],
                  borderRadius: 6,
                }],
              }} options={{ ...chartOptions, indexAxis: 'y' }} />}
            </div>
          </div>

          <div className="chart-card card">
            <h3>Revenue by Category</h3>
            <div className="chart-wrapper chart-sm">
              {revenue && <Doughnut data={{
                labels: revenue.byCategory.labels,
                datasets: [{
                  data: revenue.byCategory.values,
                  backgroundColor: ['#f97316', '#fb923c', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#38bdf8', '#4ade80'],
                  borderWidth: 0,
                }],
              }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 16, font: { family: 'Inter' } } } } }} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
