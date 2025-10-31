import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Products from './Products';
import Cart from './Cart';
import Contact from './Contact';
import React, { useState } from 'react';

function App() {
  // Cart state: array of product objects
  const [cart, setCart] = useState([]);

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <Router>
        <header>
          <h1>SHOPFY</h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart [{cart.length}]</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
      <footer>
        <p><i>&copy; Copyrights - 2025</i></p>
      </footer>
    </div>
  );
}

export default App;
