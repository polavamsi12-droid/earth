import React, { useState } from 'react';
import { FacebookIcon, TwitterIcon, LinkedInIcon } from './Icons';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        {/* Brand Info */}
        <div className="footer-brand-column">
          <a href="/" className="footer-logo">
            <span className="logo-icon">🌱</span> FloraVision.
          </a>
          <p className="footer-tagline">
            From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment.
          </p>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <LinkedInIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links-column">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links-list">
            <li><a href="#home">Home</a></li>
            <li><a href="#types">Types of plants</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#privacy">Privacy</a></li>
          </ul>
        </div>

        {/* Newsletter Form */}
        <div className="footer-newsletter-column">
          <h3 className="footer-heading">For Every Update.</h3>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter Email" 
              className="newsletter-input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-subscribe">
              {subscribed ? 'SUBSCRIBED!' : 'SUBSCRIBE'}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">FloraVision © All right reserved</p>
      </div>
    </footer>
  );
}
