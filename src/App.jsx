import React, { useState } from 'react';
import './App.css';
function App() {
  const [cart, setCart] = useState(0);
  return (
    <div className="container">
      <nav className="navbar">
        <h2 style={{ letterSpacing: '-1px' }}>BREW.</h2>
        <div style={{ fontSize: '1.2rem', cursor: 'pointer' }}>
          🛒 <span style={{ fontWeight: 'bold' }}>{cart}</span>
        </div>
      </nav>
      <div className="hero">
        <img 
          src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800"
          alt="Coffee Press" 
          className="product-image"
        />
        <div className="product-info">
          <p className="tag">Premium Collection</p>
          <h1 className="title">The Minimalist Press</h1>
          <p className="price">$45.00</p>
          <p className="description">
            A masterclass in simplicity. This heat-resistant glass press delivers 
            the cleanest cup of coffee you've ever tasted, designed for the modern kitchen.
          </p>
          <div className="button-group">
            <button className="btn-primary" onClick={() => setCart(cart + 1)}>
              Add to Cart
            </button>
            <button className="btn-outline">♡</button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;

