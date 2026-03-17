import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../store/cartSlice';

const Navbar = () => {
  const totalQty = useSelector(selectTotalQuantity);
  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">🛒 ShopZone</Link>
      <div className="navbar__links">
        <Link to="/" className="navbar__link">Products</Link>
        <Link to="/cart" className="navbar__cart">
          🛍️ Cart
          {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
        </Link>
      </div>
    </nav>
  );
};
export default Navbar;
