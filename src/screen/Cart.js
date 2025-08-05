import React from 'react';
import { Link } from 'react-router-dom';
import { useCart, useDispatchcart } from '../components/ContextReducer';

export default function Cart() {
  const cartItems = useCart() || [];
  const dispatch = useDispatchcart();

  const handleRemove = (index) => {
    if (index >= 0 && index < cartItems.length) {
      dispatch({ type: 'REMOVE', index });
    }
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  // 🌟 Empty Cart UI
  if (cartItems.length === 0) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
        <div className="text-center bg-light p-5 rounded shadow" style={{ maxWidth: "500px", width: "100%" }}>
          <i className="bi bi-cart-x-fill text-danger fs-1"></i>
          <h3 className="mt-3 text-secondary">Your Cart is Empty</h3>
          <p className="text-muted">Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn btn-success mt-3">
            <i className="bi bi-arrow-left me-2"></i>Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  // ✅ Cart UI
  return (
    <div className="container mt-5 p-4 rounded shadow" style={{ backgroundColor: '#f9f9f9' }}>
      <h2 className="mb-4" style={{ color: '#42ba96' }}>🧾 Your Cart Summary</h2>

      <table className="table table-bordered">
        <thead style={{ backgroundColor: '#42ba96', color: '#fff' }}>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Qty</th>
            <th>Size</th>
            <th>Price</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody className="table-light">
          {cartItems.map((item, idx) => (
            <tr key={idx}>
              <td className="fw-bold">{idx + 1}</td>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>
                <span className="badge bg-info text-dark">{item.size}</span>
              </td>
              <td className="text-success fw-semibold">₹{item.price * item.qty}</td>
              <td>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleRemove(idx)}
                >
                  <i className="bi bi-trash-fill"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-end fw-bold fs-4 text-primary">
        Total: ₹{totalPrice}
      </div>

      <div className="text-end mt-3">
        <button className="btn" style={{ backgroundColor: '#42ba96', color: 'white' }}>
          <Link to="/checkout" className="btn btn-success">
              <i className="bi bi-credit-card-fill me-2"></i>Checkout
          </Link>

        </button>
      </div>
    </div>
  );
}
