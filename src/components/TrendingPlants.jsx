import React from 'react';
import { CartIcon } from './Icons';
import plant1 from '../assets/plantain-lilies.jpg';
import plant2 from '../assets/gold-rose.jpg';
import { useCart } from '../context/CartContext';

export default function TrendingPlants() {
  const { addToCart } = useCart();

  return (
    <section className="trending-section" id="trending">
      <div className="section-header-container">
        <div className="section-title-badge">
          <h2 className="section-title">Our Trendy plants</h2>
        </div>
      </div>

      <div className="trending-container">
        {/* Card 1: Plant Left, Text Right */}
        <div className="trending-card layout-plant-left">
          <div className="trending-image-container">
            <img 
              src={plant1} 
              alt="Desk plant decoration" 
              className="trending-plant-img"
            />
          </div>
          <div className="trending-info">
            <h3 className="trending-card-title">For Your Desks Decorations</h3>
            <p className="trending-card-desc">
              I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!
            </p>
            <div className="trending-price-row">
              <span className="price-label">Rs. 599/-</span>
              <div className="trending-actions">
                <button className="btn btn-outline btn-explore">Explore</button>
                <button 
                  className="btn-icon-cart" 
                  aria-label="Add to cart"
                  onClick={() => addToCart({ id: 'tp1', name: 'Desk plant decoration', price: 'Rs. 599/-', numericPrice: 599, img: plant1 })}
                >
                  <CartIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Text Left, Plant Right */}
        <div className="trending-card layout-plant-right">
          <div className="trending-info">
            <h3 className="trending-card-title">For Your Desks Decorations</h3>
            <p className="trending-card-desc">
              The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming
            </p>
            <div className="trending-price-row">
              <span className="price-label">Rs. 399/-</span>
              <div className="trending-actions">
                <button className="btn btn-outline btn-explore">Explore</button>
                <button 
                  className="btn-icon-cart" 
                  aria-label="Add to cart"
                  onClick={() => addToCart({ id: 'tp2', name: 'Desk succulent decoration', price: 'Rs. 399/-', numericPrice: 399, img: plant2 })}
                >
                  <CartIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="trending-image-container">
            <img 
              src={plant2} 
              alt="Desk succulent decoration" 
              className="trending-plant-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
