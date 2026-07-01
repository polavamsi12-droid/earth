import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const { isCartOpen, toggleCart, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <>
      {/* Backdrop overlay */}
      {isCartOpen && (
        <div className="cart-backdrop" onClick={toggleCart}></div>
      )}

      {/* Sidebar Panel */}
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button className="cart-close-btn" onClick={toggleCart}>&times;</button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is currently empty.</p>
              <button className="btn btn-primary" style={{marginTop: '1.5rem'}} onClick={toggleCart}>Continue Shopping</button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id || item.name}>
                  <img src={item.img} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4 className="cart-item-title">{item.name}</h4>
                    <p className="cart-item-price">Rs. {item.numericPrice}/-</p>
                    <div className="cart-item-actions">
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id || item.name, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id || item.name, item.quantity + 1)}>+</button>
                      </div>
                      <button className="remove-item-btn" onClick={() => removeFromCart(item.id || item.name)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal:</span>
              <span className="cart-total-price">Rs. {cartTotal}/-</span>
            </div>
            <button className="btn btn-primary btn-checkout" style={{width: '100%'}}>Proceed to Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}
