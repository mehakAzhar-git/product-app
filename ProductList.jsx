import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import SearchFilter from '../components/SearchFilter';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

// limit=0 se DummyJSON saare products deta hai
const API_URL = 'https://dummyjson.com/products?limit=0';

export default function ProductList() {
  const { data, loading, error, retry } = useFetch(API_URL);

  // Search aur category URL mein rakhe hain, taake detail page se Back par yaad rahein
  const [params, setParams] = useSearchParams();
  const search = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const debouncedSearch = useDebounce(search, 500);

  function setParam(name, value) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true } // har key press par nayi history entry na bane
    );
  }

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const products = data.products;
  // Set se duplicate categories hat jati hain
  const categories = [...new Set(products.map((p) => p.category))].sort();

  const query = debouncedSearch.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query) &&
      (category === '' || p.category === category)
  );

  return (
    <>
      <Hero productCount={products.length} categoryCount={categories.length} />
      <SearchFilter
        search={search}
        onSearchChange={(value) => setParam('q', value)}
        category={category}
        onCategoryChange={(value) => setParam('category', value)}
        categories={categories}
      />
      <p className="muted">{filtered.length} products found</p>
      {filtered.length === 0 ? (
        <p className="status">No products match your search.</p>
      ) : (
        <div className="grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
