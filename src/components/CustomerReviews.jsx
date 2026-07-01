import React from 'react';
import { StarIcon } from './Icons';

export default function CustomerReviews() {
  const reviews = [
    {
      id: 1,
      name: "Shelly Russel",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop",
      rating: 5,
      text: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!"
    },
    {
      id: 2,
      name: "Lula Rolfson",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop",
      rating: 5,
      text: "Each site has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors have really made a huge difference in my home."
    },
    {
      id: 3,
      name: "Carol Huels",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop",
      rating: 5,
      text: "I've been playing a little piece of nature indoor. Definitely worth the purchase! My plant collection has never looked better."
    }
  ];

  return (
    <section className="reviews-section">
      <div className="section-header-container">
        <div className="section-title-badge">
          <h2 className="section-title">Customer Review</h2>
        </div>
      </div>

      <div className="reviews-container">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <div className="review-header">
              <img src={review.avatar} alt={review.name} className="review-avatar" />
              <div className="review-info">
                <h3 className="review-name">{review.name}</h3>
                <div className="review-rating">
                  {[...Array(review.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-3.5 h-3.5 text-gold" />
                  ))}
                </div>
              </div>
            </div>
            <p className="review-text">"{review.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}
