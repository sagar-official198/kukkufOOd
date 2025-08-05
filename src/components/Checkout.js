import React, { useState, useEffect } from 'react';
import { useCart, useDispatchcart } from '../components/ContextReducer';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const cartItems = useCart() || [];
  const dispatch = useDispatchcart();
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem('authToken');
  const [paymentMode, setPaymentMode] = useState('UPI');

  // ✅ Always call hooks unconditionally (at the top level)
  useEffect(() => {
    console.log("Updated Cart Items:", cartItems);
  }, [cartItems]);

  // 🔒 Redirect if not logged in
  if (!isLoggedIn) {
    alert("Please login to proceed to checkout.");
    navigate('/login');
    return null;
  }

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  const handlePlaceOrder = () => {
    dispatch({ type: "DROP" });

    setTimeout(() => {
      navigate('/order-success');
    }, 100);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3>Your cart is empty.</h3>
        <p>Go back and add some items to checkout.</p>
        <button className="btn btn-success" onClick={() => navigate('/')}>
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* 🧾 Order Summary */}
      <h2 className="text-success mb-4">🧾 Checkout Summary</h2>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Item</th>
            <th>Qty</th>
            <th>Size</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{item.size}</td>
              <td>₹{item.price * item.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-end fs-4 fw-bold text-primary">
        Total Amount: ₹{totalPrice}
      </div>

      <div className="mt-4">
        <label className="form-label fw-semibold">Select Mode of Payment:</label>
        <select
          className="form-select"
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
        >
          <option value="UPI">UPI</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="Credit/Debit Card">Credit/Debit Card</option>
          <option value="Net Banking">Net Banking</option>
        </select>
      </div>

      <div className="text-end mt-4">
        <button className="btn btn-success btn-lg" onClick={handlePlaceOrder}>
          <i className="bi bi-bag-check-fill me-2"></i>Place Order
        </button>
      </div>
    </div>
  );
}
