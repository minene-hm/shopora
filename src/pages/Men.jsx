import React, { useState } from 'react';
import './Men.css';
import Navbar from '../components/Navbar';

import menNote1 from '../assets/men-note1.png';
import menNote2 from '../assets/men-note2.png';
import menNote3 from '../assets/men-note3.png';
import watchImage from '../assets/watch1.png';
import casual1 from '../assets/casual1.png';
import casual2 from '../assets/casual2.png';
import casual3 from '../assets/casual3.png';
import casual4 from '../assets/casual4.png';
import casual5 from '../assets/casual5.png';
import casual6 from '../assets/casual6.png';
import casual7 from '../assets/casual7.png';
import formal1 from '../assets/formal1.png';
import formal2 from '../assets/formal2.png';
import formal3 from '../assets/formal3.png';
import formal4 from '../assets/formal4.png';
import athleisure1 from '../assets/athleisure1.png';
import athleisure2 from '../assets/athleisure2.png';
import athleisure3 from '../assets/athleisure3.png';
import athleisure4 from '../assets/athleisure4.png';
import athleisure5 from '../assets/athleisure5.png';
import business1 from '../assets/watch1.png';
import business2 from '../assets/business2.png';
import business3 from '../assets/business3.png';
import business4 from '../assets/business4.png';
import menSpecialOfferImage from '../assets/running.png';

import { 
  FaTools, 
  FaGem, 
  FaTachometerAlt, 
  FaPalette, 
  FaChartLine, 
  FaGift 
} from 'react-icons/fa';

const Men = () => {
  const [productPage, setProductPage] = useState(0);

  const allProducts = [
    { id: 1, name: "Shirt and Shorts Set", price: 29.99, image: casual1, type: "casual" },
    { id: 2, name: "Summer Outfit Set", price: 34.99, image: casual2, type: "casual" },
    { id: 3, name: "Classic Tipped Johnny Collar Sweater", price: 45.99, image: casual3, type: "casual" },
    { id: 4, name: "Grid Sweater Polo", price: 39.99, image: casual4, type: "casual" },
    { id: 5, name: "Cargo Pants", price: 49.99, image: casual5, type: "casual" },
    { id: 6, name: "RALPH LAUREN POLO Long Sleeve", price: 59.99, image: casual6, type: "casual" },
    { id: 7, name: "ZARA Jeans", price: 69.99, image: casual7, type: "casual" },
    { id: 8, name: "Premium Formal Suit", price: 199.99, image: formal1, type: "formal" },
    { id: 9, name: "Executive Business Attire", price: 179.99, image: formal2, type: "formal" },
    { id: 10, name: "Classic Formal Ensemble", price: 159.99, image: formal3, type: "formal" },
    { id: 11, name: "Elegant Dress Set", price: 189.99, image: formal4, type: "formal" },
    { id: 12, name: "Tracksuit 3 PCS", price: 89.99, image: athleisure1, type: "athleisure" },
    { id: 13, name: "Shorts Dry-Fit", price: 34.99, image: athleisure2, type: "athleisure" },
    { id: 14, name: "Sport Shirt", price: 39.99, image: athleisure3, type: "athleisure" },
    { id: 15, name: "Sleeveless Vest", price: 29.99, image: athleisure4, type: "athleisure" },
    { id: 16, name: "Nike Zoom", price: 129.99, image: athleisure5, type: "athleisure" },
    { id: 17, name: "Rolex Watch", price: 599.99, image: business1, type: "business" },
    { id: 18, name: "Executive Business Outfit", price: 299.99, image: business2, type: "business" },
    { id: 19, name: "Professional Attire Set", price: 249.99, image: business3, type: "business" },
    { id: 20, name: "Business Casual Ensemble", price: 199.99, image: business4, type: "business" },
  ];

  const productsPerPage = 6;
  const totalProductPages = Math.ceil(allProducts.length / productsPerPage);
  const visibleProducts = allProducts.slice(
    productPage * productsPerPage,
    (productPage + 1) * productsPerPage
  );

  const nextProductPage = () => {
    if (productPage < totalProductPages - 1) {
      setProductPage(prev => prev + 1);
    }
  };

  const prevProductPage = () => {
    if (productPage > 0) {
      setProductPage(prev => prev - 1);
    }
  };

  return (
    <div className="men-page">
      <Navbar />

      <div className="men-notes-section">
        <div className="men-notes-container">
          <div className="men-big-note">
            <div className="note-image">
              <img src={menNote1} alt="Premium Collection" />
            </div>
            <div className="note-content">
              <h3 className="note-title">CREATE YOUR INDIVIDUALITY</h3>
            </div>
          </div>

          <div className="men-small-notes">
            <div className="men-small-note">
              <div className="note-image">
                <img src={menNote2} alt="New Arrivals" />
              </div>
              <div className="note-content">
                <h3 className="note-title">NEW ARRIVALS</h3>
              </div>
            </div>

            <div className="men-small-note">
              <div className="note-image">
                <img src={menNote3} alt="Clearance" />
              </div>
              <div className="note-content">
                <h3 className="note-title">BIG CLEARANCE</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="men-watch-features">
        <div className="men-features-container">
          <h2 className="men-features-title">Craftsmanship Excellence</h2>
          <p className="men-features-subtitle">Where precision meets elegance in every timepiece</p>
          
          <div className="men-features-content">
            <div className="men-features-left">
              <div className="men-feature-item">
                <div className="men-feature-text">
                  <h4>Hand-Assembled</h4>
                  <p>Expertly crafted by master watchmakers</p>
                </div>
                <FaTools className="men-feature-icon" />
              </div>
              
              <div className="men-feature-item">
                <div className="men-feature-text">
                  <h4>Exclusive Materials</h4>
                  <p>Premium materials for exceptional quality</p>
                </div>
                <FaGem className="men-feature-icon" />
              </div>
              
              <div className="men-feature-item">
                <div className="men-feature-text">
                  <h4>Certified Chronometer</h4>
                  <p>Precision-tested for accuracy</p>
                </div>
                <FaTachometerAlt className="men-feature-icon" />
              </div>

            </div>
            <div className="men-watch-image">
              <img src={watchImage} alt="Premium Watch" />
            </div>

            <div className="men-features-right">
              <div className="men-feature-item">
                <FaPalette className="men-feature-icon" />
                <div className="men-feature-text">
                  <h4>Iconic Design</h4>
                  <p>Timeless aesthetics that never fade</p>
                </div>
              </div>
              
              <div className="men-feature-item">
                <FaChartLine className="men-feature-icon" />
                <div className="men-feature-text">
                  <h4>Investment in Time</h4>
                  <p>Value that appreciates over years</p>
                </div>
              </div>
              
              <div className="men-feature-item">
                <FaGift className="men-feature-icon" />
                <div className="men-feature-text">
                  <h4>Luxury Packaging</h4>
                  <p>Elegant presentation for your timepiece</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="men-categories-section">
        <div className="men-categories-container">
          <h2 className="men-section-title">Men's Collection</h2>

          <div className="men-products-grid">
            {visibleProducts.map(product => (
              <div key={product.id} className="men-product-card">
                <div className="men-product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="men-product-info">
                  <h4>{product.name}</h4>
                  <p className="men-product-price">${product.price}</p>
                  <button className="men-add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>

          {allProducts.length > 6 && (
            <div className="men-pagination">
              <button 
                className="men-pagination-arrow" 
                onClick={prevProductPage} 
                disabled={productPage === 0}
              >
                &#8249;
              </button>
              <span className="men-pagination-info">
                Page {productPage + 1} of {totalProductPages}
              </span>
              <button 
                className="men-pagination-arrow" 
                onClick={nextProductPage} 
                disabled={productPage === totalProductPages - 1}
              >
                &#8250;
              </button>
            </div>
          )}
        </div>
      </div>

<div className="men-special-offer-section">
  <div className="men-special-banner">
    <div className="men-offer-content">
      <div className="men-offer-text">
        <h3>Gear Up for Every Mile </h3>
        <p>Everything you need for your next run</p>
        <button className="men-shop-now-btn">
          Explore Collection <span className="men-arrow-icon">→</span>
        </button>
      </div>
    </div>
    <div className="men-offer-image">
      <img src={menSpecialOfferImage} alt="Special Offer" />
    </div>
  </div>
</div>

      <div className="subscribe-section">
        <div className="subscribe-container">
          <h2 className="subscribe-title">Subscribe Now & Get 20% Off</h2>
          <p className="subscribe-text">Enter your email below to receive your discount code</p>
          <div className="subscribe-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="email-input"
            />
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Men;