import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="status">
      <p>Page not found.</p>
      <Link to="/">Go to products</Link>
    </div>
  );
}
