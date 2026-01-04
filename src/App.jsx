import { useEffect, useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    sort: ""
  });
  const [cart, setCart] = useState({});

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        const withStock = data.slice(0, 20).map(p => ({
          ...p,
          stock: Math.floor(Math.random() * 5) + 1
        }));
        setProducts(withStock);
      });
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (filters.search) {
      list = list.filter(p =>
        p.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.category !== "all") {
      list = list.filter(p => p.category === filters.category);
    }

    if (filters.sort === "low-high") {
      list.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "high-low") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, filters]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev[product.id];
      if (existing && existing.quantity >= product.stock) return prev;

      return {
        ...prev,
        [product.id]: {
          product,
          quantity: existing ? existing.quantity + 1 : 1
        }
      };
    });
  };

  const updateQty = (id, qty) => {
    setCart(prev => ({
      ...prev,
      [id]: { ...prev[id], quantity: qty }
    }));
  };

  const removeItem = (id) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>

      <Filters
        products={products}
        filters={filters}
        setFilters={setFilters}
      />

      <div className="layout">
        <ProductList products={filteredProducts} addToCart={addToCart} />
        <Cart cart={cart} updateQty={updateQty} removeItem={removeItem} />
      </div>
    </div>
  );
}

export default App;
