import React from 'react';

const About = () => {
  return (
    <div className="main-content">
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontFamily: 'Playfair Display', color: '#c44569', marginBottom: '2rem' }}>
            About Petal & Pearls
          </h1>
          
          <div style={{ 
            background: 'white', 
            padding: '3rem', 
            borderRadius: '20px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            marginBottom: '3rem'
          }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#666', marginBottom: '2rem' }}>
              Founded in 2020, Petal & Pearls has become a trusted name in luxury cosmetics. 
              We believe that beauty comes from within, and our products are designed to enhance 
              your natural radiance.
            </p>
            
            <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: '#666', marginBottom: '2rem' }}>
              Our carefully curated collection features premium ingredients sourced from around 
              the world. From vibrant lipsticks to flawless foundations, each product is crafted 
              with precision and love.
            </p>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '2rem', 
              marginTop: '3rem' 
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '3rem', 
                  color: '#ff6b9d', 
                  marginBottom: '1rem' 
                }}>
                  <i className="fas fa-heart"></i>
                </div>
                <h3 style={{ color: '#c44569', marginBottom: '0.5rem' }}>Cruelty-Free</h3>
                <p style={{ color: '#666' }}>All our products are never tested on animals</p>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '3rem', 
                  color: '#ff6b9d', 
                  marginBottom: '1rem' 
                }}>
                  <i className="fas fa-leaf"></i>
                </div>
                <h3 style={{ color: '#c44569', marginBottom: '0.5rem' }}>Natural</h3>
                <p style={{ color: '#666' }}>Made with premium natural ingredients</p>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '3rem', 
                  color: '#ff6b9d', 
                  marginBottom: '1rem' 
                }}>
                  <i className="fas fa-star"></i>
                </div>
                <h3 style={{ color: '#c44569', marginBottom: '0.5rem' }}>Premium Quality</h3>
                <p style={{ color: '#666' }}>Luxury cosmetics at affordable prices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;