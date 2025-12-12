import { useState } from "react";
import { useStore } from "../../shell/src/store";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [price, setPrice] = useState("");
  const [priority, setPriority] = useState("low");

  // Get from shared store
  const wishlist = useStore((state) => state.wishlist);
  const cart = useStore((state) => state.cart);
  const cartCount = useStore((state) => state.getCartCount)();
  const addToCart = useStore((state) => state.addToCart);
  const addToWishlist = useStore((state) => state.addToWishlist);
  const removeFromWishlist = useStore((state) => state.removeFromWishlist);

  const addItem = () => {
    if (input.trim() && price.trim()) {
      const newProduct = {
        id: Date.now(),
        name: input,
        price: parseFloat(price),
        category: "custom",
      };
      addToWishlist(newProduct);
      setInput("");
      setPrice("");
      setPriority("low");
    }
  };

  const deleteItem = (id) => {
    removeFromWishlist(id);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  const totalPrice = wishlist.reduce((sum, item) => sum + item.price, 0);
  const highPriorityCount = wishlist.filter(
    (item) => item.priority === "high"
  ).length;

  return (
    <div className="wishlist-container">
      <h1>⭐ Wishlist</h1>

      <div className="cart-badge">
        🛒 Cart Items: <strong>{cartCount}</strong>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Item name..."
          className="wishlist-input"
        />
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Price..."
          className="price-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="priority-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={addItem} className="add-btn">
          Add Item
        </button>
      </div>

      <div className="stats">
        <span className="stat-item">Total Items: {wishlist.length}</span>
        <span className="stat-item">
          Total Price: $
          {wishlist.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
        </span>
      </div>

      <ul className="wishlist-list">
        {wishlist.map((item) => {
          const isInCart = cart.some((cartItem) => cartItem.id === item.id);
          return (
            <li key={item.id} className="wishlist-item">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-price">${item.price.toFixed(2)}</span>
              </div>
              <div className="item-actions">
                <button
                  className={`add-to-cart-btn ${isInCart ? "in-cart" : ""}`}
                  onClick={() => handleAddToCart(item)}
                  title={isInCart ? "Already in cart" : "Move to cart"}
                >
                  {isInCart ? "✓ In Cart" : "🛒 Move to Cart"}
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="delete-btn"
                >
                  🗑️ Remove
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {wishlist.length === 0 && (
        <div className="empty-state">
          <p>Your wishlist is empty. Add items to get started!</p>
        </div>
      )}
    </div>
  );
}

export default App;
