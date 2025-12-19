import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="main-content">
      <div className="container">
        <h1 style={{ textAlign: 'center', fontSize: '3rem', fontFamily: 'Playfair Display', color: '#c44569', marginBottom: '3rem' }}>
          Contact Us
        </h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>
          <div style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '20px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)' 
          }}>
            <h2 style={{ color: '#c44569', marginBottom: '1.5rem' }}>Get in Touch</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1.5rem' }}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #f0f0f0',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s ease'
                  }}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #f0f0f0',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s ease'
                  }}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #f0f0f0',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    resize: 'vertical',
                    transition: 'border-color 0.3s ease'
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem',
                  borderRadius: '10px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease'
                }}
              >
                Send Message
              </button>
            </form>
          </div>
          
          <div style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '20px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)' 
          }}>
            <h2 style={{ color: '#c44569', marginBottom: '1.5rem' }}>Contact Information</h2>
            
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <i className="fas fa-map-marker-alt" style={{ color: '#ff6b9d', fontSize: '1.2rem', marginRight: '1rem' }}></i>
                <div>
                  <strong>Address:</strong><br />
                  123 Beauty Street<br />
                  Cosmetic City, CC 12345
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <i className="fas fa-phone" style={{ color: '#ff6b9d', fontSize: '1.2rem', marginRight: '1rem' }}></i>
                <div>
                  <strong>Phone:</strong><br />
                  +1 (555) 123-4567
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <i className="fas fa-envelope" style={{ color: '#ff6b9d', fontSize: '1.2rem', marginRight: '1rem' }}></i>
                <div>
                  <strong>Email:</strong><br />
                  info@petalandpearls.com
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <i className="fas fa-clock" style={{ color: '#ff6b9d', fontSize: '1.2rem', marginRight: '1rem' }}></i>
                <div>
                  <strong>Hours:</strong><br />
                  Mon-Fri: 9AM-6PM<br />
                  Sat-Sun: 10AM-4PM
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;