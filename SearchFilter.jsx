export default function SearchFilter({ search, onSearchChange, category, onCategoryChange, categories }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search products..."
        aria-label="Search products"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select
        aria-label="Filter by category"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
