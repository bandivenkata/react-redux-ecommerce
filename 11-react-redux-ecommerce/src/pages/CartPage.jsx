import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectCartItems, selectTotalPrice, removeFromCart, updateQuantity } from '../store/cartSlice';

const CartPage = () => {
  const dispatch  = useDispatch();
  const items     = useSelector(selectCartItems);
  const total     = useSelector(selectTotalPrice);
  const navigate  = useNavigate();

  if (items.length === 0) return (
    <div className="empty-cart">
      <div className="empty-cart__icon">🛒</div>
      <h2>Your cart is empty</h2>
      <Link to="/" className="btn-primary">Continue Shopping</Link>
    </div>
  );

  return (
    <div className="cart-page">
      <h1>🛍️ Shopping Cart ({items.length} items)</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <span className="cart-item__image">{item.image}</span>
              <div className="cart-item__details">
                <h3>{item.name}</h3>
                <p className="cart-item__price">${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-item__controls">
                <button className="qty-btn"
                  onClick={() => item.quantity > 1
                    ? dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                    : dispatch(removeFromCart(item.id))}>−</button>
                <span className="qty-value">{item.quantity}</span>
                <button className="qty-btn"
                  onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
              </div>
              <span className="cart-item__subtotal">${item.subtotal.toFixed(2)}</span>
              <button className="btn-remove" onClick={() => dispatch(removeFromCart(item.id))}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span className="free">FREE</span></div>
          <div className="summary-row"><span>Tax (8%)</span><span>${(total * 0.08).toFixed(2)}</span></div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${(total * 1.08).toFixed(2)}</span>
          </div>
          <button className="btn-checkout" onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <Link to="/" className="btn-continue">← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};
export default CartPage;
