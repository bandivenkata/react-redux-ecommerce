import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../store/ordersSlice';
import { clearCart, selectCartItems, selectTotalPrice } from '../store/cartSlice';

const CheckoutPage = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const cartItems  = useSelector(selectCartItems);
  const totalPrice = useSelector(selectTotalPrice);
  const { loading } = useSelector(s => s.orders);

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    address: '', city: '', state: '', zip: '',
    cardNumber: '', expiry: '', cvv: '',
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const resultAction = await dispatch(placeOrder({
      cartItems,
      totalPrice: parseFloat((totalPrice * 1.08).toFixed(2)),
      customerInfo: form,
    }));
    if (placeOrder.fulfilled.match(resultAction)) {
      dispatch(clearCart());
      navigate('/order-confirm');
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="form-section">
          <h2>📦 Shipping Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input name="firstName" required value={form.firstName} onChange={handleChange} placeholder="Venkata" />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input name="lastName" required value={form.lastName} onChange={handleChange} placeholder="Bandi" />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="venkata@email.com" />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input name="address" required value={form.address} onChange={handleChange} placeholder="123 Main Street" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input name="city" required value={form.city} onChange={handleChange} placeholder="Middletown" />
            </div>
            <div className="form-group">
              <label>State</label>
              <input name="state" required value={form.state} onChange={handleChange} placeholder="NJ" />
            </div>
            <div className="form-group">
              <label>ZIP</label>
              <input name="zip" required value={form.zip} onChange={handleChange} placeholder="07748" />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>💳 Payment</h2>
          <div className="form-group">
            <label>Card Number</label>
            <input name="cardNumber" required value={form.cardNumber} onChange={handleChange} placeholder="4242 4242 4242 4242" maxLength={19} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Expiry</label>
              <input name="expiry" required value={form.expiry} onChange={handleChange} placeholder="MM/YY" />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input name="cvv" required value={form.cvv} onChange={handleChange} placeholder="123" maxLength={4} />
            </div>
          </div>
        </div>

        <div className="checkout-total">
          <span>Order Total:</span>
          <strong>${(totalPrice * 1.08).toFixed(2)}</strong>
        </div>

        <button type="submit" className="btn-place-order" disabled={loading}>
          {loading ? 'Placing Order...' : '✅ Place Order'}
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
