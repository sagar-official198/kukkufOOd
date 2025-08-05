import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Badge from 'react-bootstrap/Badge';
import './style.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useCart } from './ContextReducer';

export default function Navbar() {
  const navigate = useNavigate();
  const cartItems = useCart() || [];

  const isLoggedIn = localStorage.getItem('authToken');

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/');
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{ backgroundColor: '#4CAF50' }}
    >
      <div className="container-fluid">
        <Link className=" navbar-brand fs-1 fw-bold fst-italic" id="foods" to="/">
          KuKKufOOd
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
               {!isLoggedIn && (
              <>
            <li className="nav-item">
              <Link className="nav-link" aria-current="page" to="/">
                Home
              </Link>
            </li>
              </>
            )}

            {!isLoggedIn && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/createuser">
                    SignUp
                  </Link>
                </li>
              </>
            )}
          </ul>

          {isLoggedIn && (
            <div className="d-flex ms-auto align-items-center">
              <div className="position-relative me-3">
                <Link to="/Cart" className="btn btn-outline-light">
                  <i className="bi bi-cart-fill me-1"></i>Cart
                </Link>
                <Badge
                  pill
                  bg="danger"
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cartItems.length}
                </Badge>
              </div>

              <button className="btn btn-danger" onClick={handleLogout}>
                <i className="bi bi-box-arrow-right me-1"></i>Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
