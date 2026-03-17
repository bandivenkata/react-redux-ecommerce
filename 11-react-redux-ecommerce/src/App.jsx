import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { store } from './store/store';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmPage from './pages/OrderConfirmPage';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/"             element={<HomePage />} />
            <Route path="/product/:id"  element={<ProductPage />} />
            <Route path="/cart"         element={<CartPage />} />
            <Route path="/checkout"     element={<CheckoutPage />} />
            <Route path="/order-confirm" element={<OrderConfirmPage />} />
          </Routes>
        </main>
      </Router>
    </Provider>
  );
}

export default App;
