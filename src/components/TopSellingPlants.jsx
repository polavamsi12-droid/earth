import React from 'react';
import { CartIcon } from './Icons';
import AglaonemaPlant from '../assets/aglaonema-plant.jpg';
import PlantainLilies from '../assets/plantain-lilies.jpg';
import Cactus from '../assets/cactus.jpg';
import SwissCheesePlant from '../assets/swiss-cheese-plant.jpg';
import SansevieriaPlant from '../assets/sansevieria-plant.jpg';
import AgavePlant from '../assets/agave-plant.jpg';
import { useCart } from '../context/CartContext';

export default function TopSellingPlants() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Aglaonema plant",
      desc: "The Aglaonema plant, commonly known as Chinese Evergreen, is popular for its attractive foliage and ease of care.",
      price: "Rs. 300/-",
      numericPrice: 300,
      img: AglaonemaPlant
    },
    {
      id: 2,
      name: "Plantain Lilies",
      desc: "Hostas are primarily grown for their leaves, which come in a wide variety of shapes, sizes, and eye-catching textures.",
      price: "Rs. 380/-",
      numericPrice: 380,
      img: PlantainLilies
    },
    {
      id: 3,
      name: "Cactus",
      desc: "Cactus is known for their ability to thrive in dry environments. They require minimal watering and look beautiful.",
      price: "Rs. 250/-",
      numericPrice: 250,
      img: Cactus
    },
    {
      id: 4,
      name: "Swiss cheese Plant",
      desc: "It is a popular houseplant known for its distinctive perforated leaves, bringing a tropical touch to any home.",
      price: "Rs. 400/-",
      numericPrice: 400,
      img: SwissCheesePlant
    },
    {
      id: 5,
      name: "Sansevieria plant",
      desc: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature, filtering air efficiently.",
      price: "Rs. 450/-",
      numericPrice: 450,
      img: SansevieriaPlant
    },
    {
      id: 6,
      name: "Agave plant",
      desc: "The Agave plant is a genus of succulent plants known for their strong leaves, architectural forms, and resilience.",
      price: "Rs. 350/-",
      numericPrice: 350,
      img: AgavePlant
    }
  ];

  return (
    <section className="topselling-section" id="top-selling">
      <div className="section-header-container">
        <div className="section-title-badge">
          <h2 className="section-title">Our Top Selling Plants</h2>
        </div>
      </div>

      <div className="topselling-grid">
        {products.map((product) => (
          <div className="topselling-card" key={product.id}>
            <div className="topselling-image-wrapper">
              <img src={product.img} alt={product.name} className="topselling-img" />
            </div>
            <div className="topselling-info">
              <h3 className="product-card-title">{product.name}</h3>
              <p className="product-card-desc">{product.desc}</p>
              <div className="product-card-footer">
                <span className="product-card-price">{product.price}</span>
                <button 
                  className="btn-icon-cart-circle" 
                  aria-label={`Add ${product.name} to cart`}
                  onClick={() => addToCart(product)}
                >
                  <CartIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
