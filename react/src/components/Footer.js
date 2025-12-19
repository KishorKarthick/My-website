import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Petal & Pearls</h3>
          <p>Your premier destination for luxury cosmetics and beauty products. Discover your perfect look with our curated collection.</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <p><a href="/">Home</a></p>
          <p><a href="/products">Products</a></p>
          <p><a href="/about">About Us</a></p>
          <p><a href="/contact">Contact</a></p>
        </div>
        <div className="footer-section">
          <h3>Customer Service</h3>
          <p><a href="#">Shipping Info</a></p>
          <p><a href="#">Returns</a></p>
          <p><a href="#">Size Guide</a></p>
          <p><a href="#">FAQ</a></p>
        </div>
        <div className="footer-section">
          <h3>Contact Info</h3>
          <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
          <p><i className="fas fa-envelope"></i> info@petalandpearls.com</p>
          <p><i className="fas fa-map-marker-alt"></i> 123 Beauty Street, Cosmetic City</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Petal & Pearls. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;