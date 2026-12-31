import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

export default function Cart() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="status">
        <p>Your cart is empty.</p>
        <Link to="/">Browse products</Link>
      </div>
    );
  }

  return (
    <>
      <h1>Your cart</h1>
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      <div className="summary">
        <strong>Total ({totalItems} items): ${totalPrice.toFixed(2)}</strong>
        <button className="secondary" onClick={clearCart}>Clear cart</button>
      </div>
    </>
  );
}
