import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div className="cart-info">
        <Link to={`/product/${item.id}`}>{item.title}</Link>
        <p className="muted">${item.price.toFixed(2)} each</p>
      </div>
      <div className="quantity">
        <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
        <span>{item.quantity}</span>
        <button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
      </div>
      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
      <button className="secondary" onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  );
}
