import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import AglaonemaPlant from '../assets/aglaonema-plant.jpg';
import AgavePlant from '../assets/agave-plant.jpg';
import Cactus from '../assets/cactus.jpg';

export default function O2Plants() {
  const slides = [
    {
      id: 1,
      title: "We Have Small And Best O2 Plants Collection's",
      text1: "Oxygen-producing plants, often referred to as 'O2 plants,' are those that release Oxygen into the atmosphere through the process of photosynthesis.",
      text2: "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
      img: AglaonemaPlant
    },
    {
      id: 2,
      title: "Purify Your Workspace Air Quality",
      text1: "Positioning O2 plants on your workspace desk helps capture dust, filter chemicals, and continuously replenish fresh oxygen levels.",
      text2: "Increased oxygen flow directly improves cognitive concentration, reduces physical fatigue, and creates a peaceful working ambiance.",
      img: Cactus
    },
    {
      id: 3,
      title: "Low Maintenance Oxygen Boosters",
      text1: "These selected plants are chosen for their resilience, requiring minimal watering while maximizing environmental carbon absorption.",
      text2: "Excellent for bedrooms and closed living rooms where standard air exchange is low and ambient humidity needs a natural boost.",
      img: AgavePlant
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="o2-section" id="o2">
      <div className="section-header-container">
        <div className="section-title-badge">
          <h2 className="section-title">Our Best o2</h2>
        </div>
      </div>

      <div className="o2-card">
        {/* Left: Plant image */}
        <div className="o2-image-container">
          <img 
            src={slides[activeSlide].img} 
            alt={slides[activeSlide].title} 
            className="o2-plant-img"
          />
        </div>

        {/* Right: Text and controls */}
        <div className="o2-info-container">
          <h3 className="o2-card-title">{slides[activeSlide].title}</h3>
          <p className="o2-card-desc">{slides[activeSlide].text1}</p>
          <p className="o2-card-desc secondary">{slides[activeSlide].text2}</p>
          
          <div className="o2-action-row">
            <button className="btn btn-outline btn-explore-o2">Explore</button>
            
            <div className="o2-navigation">
              <button className="nav-arrow-btn" onClick={handlePrev} aria-label="Previous Slide">
                <ChevronLeftIcon className="w-5 h-5" />
                <span>Prev</span>
              </button>
              <span className="nav-divider">|</span>
              <button className="nav-arrow-btn" onClick={handleNext} aria-label="Next Slide">
                <span>Next</span>
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination dots at the bottom of the section */}
      <div className="o2-pagination-dots">
        {slides.map((_, index) => (
          <button 
            key={index} 
            className={`pagination-dot ${index === activeSlide ? 'active' : ''}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
