
function Cart({ cart, updateQty, removeItem }) {
  const items = Object.values(cart);

  if (!items.length) return <p>Empty Cart</p>;

  const total = items.reduce(
    (sum, i) => sum + i.quantity * i.product.price,
    0
  );

  return (
    <div className="cart">
      <h3>Cart</h3>

      {items.map(({ product, quantity }) => (
        <div key={product.id} className="cart-item">
          <span>{product.title}</span>
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={e =>
              updateQty(product.id, Number(e.target.value))
            }
          />
          <button onClick={() => removeItem(product.id)}>Remove</button>
        </div>
      ))}

      <h4>Total: ₹ {total.toFixed(2)}</h4>
    </div>
  );
}

export default Cart;

