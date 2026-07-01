import React, { useState } from 'react';
import { SearchIcon, CartIcon, MenuIcon } from './Icons';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { cartItems, toggleCart } = useCart();
  
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/" className="nav-logo">
          <span className="logo-icon">🌱</span> FloraVision.
        </a>

        {/* Desktop Menu */}
        <ul className={`nav-menu ${isMobileOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="#home" className="nav-link" onClick={() => setIsMobileOpen(false)}>Home</a>
          </li>
          <li className="nav-item dropdown">
            <a href="#types" className="nav-link dropdown-toggle">
              Plants Types <span className="dropdown-arrow">▼</span>
            </a>
            <ul className="dropdown-menu">
              <li><a href="#trending" onClick={() => setIsMobileOpen(false)}>Trending Plants</a></li>
              <li><a href="#top-selling" onClick={() => setIsMobileOpen(false)}>Top Selling Plants</a></li>
              <li><a href="#o2" onClick={() => setIsMobileOpen(false)}>O₂ Plants</a></li>
            </ul>
          </li>
          <li className="nav-item">
            <a href="#more" className="nav-link" onClick={() => setIsMobileOpen(false)}>More</a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link" onClick={() => setIsMobileOpen(false)}>Contact</a>
          </li>
        </ul>

        {/* Right Controls */}
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search">
            <SearchIcon className="w-5 h-5" />
          </button>
          <button className="icon-btn cart-btn" aria-label="Cart" onClick={toggleCart}>
            <CartIcon className="w-5 h-5" />
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </button>
          <button 
            className="icon-btn mobile-menu-btn" 
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle Menu"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
