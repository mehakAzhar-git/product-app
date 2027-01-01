export default function Hero({ productCount, categoryCount }) {
  return (
    <section className="hero">
      <p className="hero-tag">✨ Explore our collection</p>
      <h1>
        Our <span>Products</span>
      </h1>
      <p>Search, filter and find what you love.</p>
      <div className="hero-stats">
        <span>{productCount} products</span>
        <span>{categoryCount} categories</span>
      </div>
    </section>
  );
}
