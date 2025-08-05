import React from 'react';
import { Link } from 'react-router-dom';
import './style.css';

export default function Footer() {
  return (
    <footer className="bg-success text-white pt-4 pb-3 mt-5 border-top shadow-sm">
      <div className="container">
        <div className="row text-center text-md-start align-items-center">
          
          {/* Brand Info */}
          <div className="col-md-4 mb-4 mb-md-0">
            <Link className="navbar-brand fs-2 fw-bold fst-italic text-white" to="/">
              KuKKufOOd
            </Link>
            <p className="mt-2">© 2025 KuKKufOOd. All rights reserved.</p>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-semibold">Contact Us</h5>
            <p className="mb-1">📞 +91-9876543210</p>
            <p>📧 support@kukkuf00d.com</p>
          </div>

          {/* Social Media */}
          <div className="col-md-4">
            <h5 className="fw-semibold">Follow Us</h5>
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
