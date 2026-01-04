function Filters({ products, filters, setFilters }) {
  const categories = ["all", ...new Set(products.map(p => p.category))];

  return (
    <div className="filters">
      <input
        placeholder="Search..."
        value={filters.search}
        onChange={e =>
          setFilters({ ...filters, search: e.target.value })
        }
      />

      <select
        value={filters.category}
        onChange={e =>
          setFilters({ ...filters, category: e.target.value })
        }
      >
        {categories.map(c => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={e =>
          setFilters({ ...filters, sort: e.target.value })
        }
      >
        <option value="">Sort</option>
        <option value="low-high">Low → High</option>
        <option value="high-low">High → Low</option>
      </select>

      <button onClick={() => setFilters({ search: "", category: "all", sort: "" })}>
        Clear
      </button>
    </div>
  );
}

export default Filters;
