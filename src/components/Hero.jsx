import React, { useState } from 'react';
import { PlayIcon, StarIcon } from './Icons';
import heroBg from '../assets/hero-bg.jpg';
import AglaonemaPlant from '../assets/aglaonema-plant.jpg';
import AgavePlant from '../assets/agave-plant.jpg';
import Cactus from '../assets/cactus.jpg';
import PlantainLilies from '../assets/plantain-lilies.jpg';
import SwissCheesePlant from '../assets/swiss-cheese-plant.jpg';
import { useCart } from '../context/CartContext';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { addToCart } = useCart();

  const heroProducts = [
    {
      id: 1,
      name: "Aglaonema plant",
      category: "Indoor Plant",
      img: AglaonemaPlant,
      price: "Rs. 300/-",
      numericPrice: 300
    },
    {
      id: 2,
      name: "Plantain Lilies",
      category: "Outdoor Plant",
      img: PlantainLilies,
      price: "Rs. 380/-",
      numericPrice: 380
    },
    {
      id: 3,
      name: "Cactus",
      category: "Desert Plant",
      img: Cactus,
      price: "Rs. 250/-",
      numericPrice: 250
    },
    {
      id: 4,
      name: "Swiss cheese Plant",
      category: "Indoor Plant",
      img: SwissCheesePlant,
      price: "Rs. 400/-",
      numericPrice: 400
    }
  ];

  const currentProduct = heroProducts[currentSlide];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroProducts.length);
  };

  return (
    <section className="hero-section" id="home">
      {/* Background Central plant image from assets */}
      <div className="hero-bg-wrapper">
        <img src={heroBg} alt="Central Bush" className="hero-bg-plant" />
      </div>

      <div className="hero-container">
        {/* Left Hero Content */}
        <div className="hero-left">
          <h1 className="hero-title">Earth's Exhale</h1>
          <p className="hero-subtitle">
            "Earth's Exhale" symbolizes the purity and vitality of the Earth's natural environment and its essential role in sustaining life.
          </p>
          <div className="hero-actions">
            <button className="btn btn-outline btn-buy" onClick={() => addToCart(currentProduct)}>Buy Now</button>
            <button className="btn-play-link">
              <span className="play-icon-wrapper">
                <PlayIcon className="w-4 h-4 fill-white" />
              </span>
              Live Demo...
            </button>
          </div>

          {/* Floating Testimonial Card */}
          <div className="floating-card testimonial-card">
            <div className="testimonial-header">
              <img
                src={AglaonemaPlant}
                alt="Ronnie Hamill"
                className="testimonial-avatar"
              />
              <img
                src={Cactus}
                alt="Ronnie Hamill"
                className="testimonial-avatar"
              />
              <img
                src={AgavePlant}
                alt="Ronnie Hamill"
                className="testimonial-avatar"
              />
              <div className="testimonial-info">
                <h4 className="testimonial-name">Ronnie Hamill</h4>
                <div className="testimonial-stars">
                  <StarIcon className="w-3 h-3 text-gold" />
                  <StarIcon className="w-3 h-3 text-gold" />
                  <StarIcon className="w-3 h-3 text-gold" />
                  <StarIcon className="w-3 h-3 text-gold" />
                  <StarIcon className="w-3 h-3 text-gold" />
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              I can't express how thrilled I am with my new natural plants. They bring such a fresh and vibrant energy to my home.
            </p>
          </div>
        </div>

        {/* Right Hero Content (Floating Product Card) */}
        <div className="hero-right">
          <div className="floating-product-card">
            <div className="floating-product-image-wrapper">
              <img
                src={currentProduct.img}
                alt={currentProduct.name}
                className="floating-product-image"
              />
            </div>
            <div className="floating-product-details">
              <span className="product-category">{currentProduct.category}</span>
              <h3 className="product-name">{currentProduct.name}</h3>
              <div className="product-action-row">
                <button className="btn btn-primary btn-sm" onClick={() => addToCart(currentProduct)}>Buy Now</button>
                <div className="carousel-dots-mini">
                  {heroProducts.map((_, index) => (
                    <span 
                      key={index} 
                      className={`dot ${index === currentSlide ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(index)}
                      style={{ cursor: 'pointer' }}
                    ></span>
                  ))}
                </div>
              </div>
            </div>
            <div className="card-arrow-indicator" onClick={nextSlide}>
              <span>➔</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
