import React, { Suspense, useState, lazy } from "react";
import { useStore } from "./store";
import "./App.css";

// Import components directly from the same monorepo
const TodoApp = lazy(() => import("../../todo-app/src/App.jsx"));
const WishlistApp = lazy(() => import("../../wishlist-app/src/App.jsx"));

function App() {
  const [activeTab, setActiveTab] = useState("products");

  const products = useStore((state) => state.getFilteredProducts());

  const cart = useStore((state) => state.cart);

  const wishlist = useStore((state) => state.wishlist);
  const addToCart = useStore((state) => state.addToCart);
  const addToWishlist = useStore((state) => state.addToWishlist);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateCartQty = useStore((state) => state.updateCartQty);
  const searchQuery = useStore((state) => state.searchQuery);
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const getCartTotal = useStore((state) => state.getCartTotal)();
  const cartCount = useStore((state) => state.getCartCount)();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🏪 Micro Frontend Store</h1>
        <nav className="app-nav">
          <button
            className={`nav-btn ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            🛍️ Products
          </button>
          <button
            className={`nav-btn ${activeTab === "cart" ? "active" : ""}`}
            onClick={() => setActiveTab("cart")}
          >
            🛒 Cart ({cartCount})
          </button>
          <button
            className={`nav-btn ${activeTab === "todo" ? "active" : ""}`}
            onClick={() => setActiveTab("todo")}
          >
            📝 Todo
          </button>
          <button
            className={`nav-btn ${activeTab === "wishlist" ? "active" : ""}`}
            onClick={() => setActiveTab("wishlist")}
          >
            ⭐ Wishlist
          </button>
        </nav>
      </header>

      <main className="app-main">
        <Suspense fallback={<div className="loader">Loading...</div>}>
          {activeTab === "products" && (
            <div className="products-section">
              <div className="search-bar">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="products-grid">
                {products.map((product) => {
                  const inWishlist = wishlist.some(
                    (item) => item.id === product.id
                  );
                  return (
                    <div key={product.id} className="product-card">
                      <h3>{product.name}</h3>
                      <p className="product-price">${product.price}</p>
                      <div className="product-buttons">
                        <button
                          className="add-to-cart-btn"
                          onClick={() => addToCart(product)}
                        >
                          🛒 Add to Cart
                        </button>
                        <button
                          className={`add-to-wishlist-btn ${
                            inWishlist ? "in-wishlist" : ""
                          }`}
                          onClick={() => addToWishlist(product)}
                          title={
                            inWishlist
                              ? "Already in wishlist"
                              : "Add to wishlist"
                          }
                        >
                          {inWishlist ? "✓ Saved" : "⭐ Wishlist"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "cart" && (
            <div className="cart-section">
              <h2>Shopping Cart</h2>
              {cart.length === 0 ? (
                <p className="empty-cart">Cart is empty!</p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div className="item-details">
                          <h4>{item.name}</h4>
                          <p>
                            ${item.price} x {item.qty} = $
                            {(item.price * item.qty).toFixed(2)}
                          </p>
                        </div>
                        <div className="item-actions">
                          <input
                            type="number"
                            min="1"
                            value={item.qty}
                            onChange={(e) =>
                              updateCartQty(item.id, parseInt(e.target.value))
                            }
                            className="qty-input"
                          />
                          <button
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total">
                    <h3>Total: ${getCartTotal.toFixed(2)}</h3>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === "todo" && <TodoApp />}
          {activeTab === "wishlist" && <WishlistApp />}
        </Suspense>
      </main>
    </div>
  );
}

export default App;
