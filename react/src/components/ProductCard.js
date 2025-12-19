import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <img 
        src={product.image} 
        alt={product.name} 
        className="product-image"
      />
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price}</div>
        <button 
          className="add-to-cart"
          onClick={() => onAddToCart(product)}
        >
          <i className="fas fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;