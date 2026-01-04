function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <h4>{product.title}</h4>
      <p><strong>₹ {product.price}</strong></p>

      <p>{product.category}</p>
      <p>{product.stock > 0 ? "In Stock" : "Out of Stock"}</p>

      <button
        disabled={product.stock === 0}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
