import { MdRestaurantMenu } from 'react-icons/md';
import { FiGithub } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand"><MdRestaurantMenu className="brand-icon" /><span>Foodie</span></div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Foodie. Delicious food, delivered fast.</p>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-link"><FiGithub /> GitHub</a>
      </div>
    </footer>
  );
}
