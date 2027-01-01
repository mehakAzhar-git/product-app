import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
      </Link>
      <p className="muted">{product.category}</p>
      <div className="card-footer">
        <strong>${product.price.toFixed(2)}</strong>
        <button onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}
