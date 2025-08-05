import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <div className="bg-light p-5 rounded shadow-sm">
        <h1 className="text-success mb-4">
          <i className="bi bi-check-circle-fill me-2"></i>
          Thank You for Your Order!
        </h1>
        <p className="lead">We appreciate your purchase. Your delicious food is on its way!</p>

        <button
          className="btn btn-primary mt-4"
          onClick={() => navigate('/')}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
