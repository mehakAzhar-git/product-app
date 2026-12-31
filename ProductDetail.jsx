import { useLocation, useNavigate, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetail() {
  const { id } = useParams(); // URL /product/:id se id
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, cart } = useCart();
  const { data: product, loading, error, retry } = useFetch(
    `https://dummyjson.com/products/${encodeURIComponent(id)}`
  );

  // key "default" ho to user seedha is URL par aaya hai, peeche app ka koi page nahi
  const goBack = () => (location.key === 'default' ? navigate('/') : navigate(-1));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const inCart = cart.find((item) => item.id === product.id);

  return (
    <>
      <button className="secondary" onClick={goBack}>← Back</button>
      <div className="detail">
        <img src={product.images?.[0] ?? product.thumbnail} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p className="muted">
            {[product.brand, product.category].filter(Boolean).join(' · ')}
          </p>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <p>Rating: {product.rating} / 5 · Stock: {product.stock}</p>
          <button onClick={() => addToCart(product)}>Add to cart</button>
          {inCart && <p className="muted">In cart: {inCart.quantity}</p>}
        </div>
      </div>
    </>
  );
}
