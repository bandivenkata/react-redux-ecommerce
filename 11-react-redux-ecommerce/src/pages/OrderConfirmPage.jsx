import React from 'react';
import { useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';

const OrderConfirmPage = () => {
  const order = useSelector(s => s.orders.current);
  if (!order) return <Navigate to="/" />;

  return (
    <div className="confirm-page">
      <div className="confirm-card">
        <div className="confirm-icon">✅</div>
        <h1>Order Confirmed!</h1>
        <p className="confirm-order-id">Order ID: <strong>{order.orderId}</strong></p>
        <p className="confirm-delivery">Estimated Delivery: <strong>{order.estimatedDelivery}</strong></p>
        <div className="confirm-items">
          <h3>Items Ordered</h3>
          {order.items.map(item => (
            <div key={item.id} className="confirm-item">
              <span>{item.image} {item.name}</span>
              <span>x{item.quantity} — ${item.subtotal.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="confirm-total">
          <span>Total Charged:</span>
          <strong>${order.totalPrice.toFixed(2)}</strong>
        </div>
        <Link to="/" className="btn-primary" style={{ marginTop: '24px', display: 'inline-block' }}>
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
};
export default OrderConfirmPage;
