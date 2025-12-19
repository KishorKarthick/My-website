import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Products = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Face', 'Eyes', 'Lips'];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="main-content">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '3rem', fontFamily: 'Playfair Display', color: '#c44569' }}>
          Our Products
        </h1>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                margin: '0 0.5rem',
                padding: '0.8rem 1.5rem',
                border: 'none',
                borderRadius: '25px',
                background: selectedCategory === category 
                  ? 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)' 
                  : 'white',
                color: selectedCategory === category ? 'white' : '#c44569',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;