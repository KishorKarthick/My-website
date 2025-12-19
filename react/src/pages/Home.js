import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = ({ onAddToCart }) => {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="main-content">
      <div className="container">
        <section className="hero">
          <h1>Welcome to Petal & Pearls</h1>
          <p>Discover luxury cosmetics that enhance your natural beauty</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </section>

        <section>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem', fontFamily: 'Playfair Display', color: '#c44569' }}>
            Featured Products
          </h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;