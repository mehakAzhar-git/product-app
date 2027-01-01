import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="brand">Product Explorer</Link>
      <Link to="/cart" className="cart-link">
        Cart <span className="badge">{totalItems}</span>
      </Link>
    </header>
  );
}
