import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendingPlants from './components/TrendingPlants';
import TopSellingPlants from './components/TopSellingPlants';
import CustomerReviews from './components/CustomerReviews';
import O2Plants from './components/O2Plants';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';

export default function App() {
  return (
    <CartProvider>
      <div className="app-wrapper">
        <Navbar />
        <CartSidebar />
        <Hero />
        <TrendingPlants />
        <TopSellingPlants />
        <CustomerReviews />
        <O2Plants />
        <Footer />
      </div>
    </CartProvider>
  );
}
