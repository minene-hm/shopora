import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import './Home.css';
import heroImage from '../assets/hero-image.png'; 

import techImage from '../assets/tech-image.png';
import menImage from '../assets/men-image.png';
import womenImage from '../assets/women-image.jpg';
import kidsImage from '../assets/kids-image.png';
import product1 from '../assets/product1.png';
import product2 from '../assets/product2.png';
import product3 from '../assets/product3.png';
import product4 from '../assets/product4.png';
import product5 from '../assets/product5.png';
import product6 from '../assets/product6.png';
import product7 from '../assets/product7.png';
import product8 from '../assets/product8.png';
import product9 from '../assets/product9.png';
import product10 from '../assets/product10.png';
import dysonImage from '../assets/dyson-airwrap.jpeg';
import appleWatchImage from '../assets/apple-watch.jpeg';
import jblSpeakerImage from '../assets/jbl-speaker.jpeg';
import gamingLeft from '../assets/gaming-left.png';
import gamingRight from '../assets/gaming-right.png'


const Home = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [favorites, setFavorites] = useState(new Set());
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  
  const featuredSections = [
    {
      title: "Latest Tech",
      subtitle: "Discover Cutting-Edge Technology",
      description: "Explore the newest gadgets and electronics that will revolutionize your life",
      image: techImage,
      color: "#F5F1E8",
      link: "/tech"
    },
    {
      title: "Men's Collection",
      subtitle: "Style for the Modern Man",
      description: "Elevate your wardrobe with our premium men's fashion collection",
      image: menImage,
      color: "#D9C4B0",
      link: "/men"
    },
    {
      title: "Women's Fashion",
      subtitle: "Elegance Redefined",
      description: "Discover stunning pieces that celebrate feminine beauty and confidence",
      image: womenImage,
      color: "#E8D0D0",
      link: "/women"
    },
    {
      title: "Kids' Corner",
      subtitle: "Fun and Comfort for Little Ones",
      description: "Adorable clothing that lets kids be kids while looking fabulous",
      image: kidsImage,
      color: "#FFD4A3",
      link: "/kids"
    }
  ];

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 80.99,
      image: product1,
      rating: 4.5,
      description: "Premium wireless headphones with noise cancellation, deep bass, and up to 30 hours of battery life for an immersive audio experience."
    },
    {
      id: 2,
      name: "Charles & Keith Bag",
      price: 77.99,
      image: product2,
      rating: 4.3,
      description: "Premium wireless headphones with noise cancellation, deep bass, and up to 30 hours of battery life for an immersive audio experience."
    },
    {
      id: 3,
      name: "Old Money Shirt",
      price: 50,
      image: product3,
      rating: 4.7,
      description: "Classic 'Old Money' style shirt made with premium cotton for a luxurious feel and a sophisticated, timeless look."
    },
    {
      id: 4,
      name: "Galaxy Z Flip 6",
      price: 589,
      image: product4,
      rating: 4.2,
      description: "The innovative Samsung Galaxy Z Flip 6 with a foldable AMOLED display, powerful performance, and an ultra-compact design."
    },
    {
      id: 5,
      name: "Apple MacBook Air M4 ",
      price: 999,
      image: product5,
      rating: 4.4,
      description: "The latest Apple MacBook Air M4 with incredible speed, vibrant Retina display, and up to 20 hours of battery life in a sleek, lightweight design."
    },
    {
      id: 6,
      name: "GUCCI Sunglasses",
      price: 299.99,
      image: product6,
      rating: 4.6,
      description: "Stylish and luxurious GUCCI sunglasses featuring UV400 protection and a bold design to elevate any outfit."
    },
    {
      id: 7,
      name: " Women's ZARA Sweater",
      price: 60.99,
      image: product7,
      rating: 4.1,
      description: "Cozy and trendy ZARA sweater for women, made with soft knit fabric to keep you warm and stylish all season."
    },
    {
      id: 8,
      name: "ASICS NOVABLAST 5  running shoes",
      price: 148.99,
      image: product8,
      rating: 4.0,
      description: "High-performance ASICS NOVABLAST 5 running shoes with advanced cushioning technology for maximum comfort and speed."
    },
      {
      id: 9,
      name: "Love Bracelet Cartier Gold Jewellery",
      price: 4.995,
      image: product9,
      rating: 4.0,
      description: "Iconic Cartier Love bracelet crafted from 18K gold, symbolizing eternal love and timeless elegance."
    },
      {
      id: 10,
      name: "Rolex watch",
      price: 12.100,
      image: product10,
      rating: 4.0,
      description: "Luxury Rolex watch with precision Swiss craftsmanship, premium materials, and an iconic design that stands the test of time."
    }
 
  ];

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };
   
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % featuredSections.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const nextFeature = () => {
    setCurrentFeature((prev) => (prev + 1) % featuredSections.length);
  };

  const prevFeature = () => {
    setCurrentFeature((prev) => (prev - 1 + featuredSections.length) % featuredSections.length);
  };

  return (
    <div className="home-container">
      <div className="hero">
        <img 
          src={heroImage} 
          alt="Fashion" 
          className="hero-image"
        />
        <div className="hero-content">
          <h1 className="hero-title">SHOPORA</h1>
        </div>
      </div>

      <div style={{ height: '40px' }}></div>

      <div className="featured-section" style={{ backgroundColor: featuredSections[currentFeature].color }}>

        <button className="nav-arrow nav-arrow-left" onClick={prevFeature}>
          ‹
        </button>
        
        <button className="nav-arrow nav-arrow-right" onClick={nextFeature}>
          ›
        </button>
        
        <div className="featured-container">
          <div className="featured-content">
            <h3 className="featured-subtitle">{featuredSections[currentFeature].subtitle}</h3>
            <h2 className="featured-title">{featuredSections[currentFeature].title}</h2>
            <p className="featured-description">{featuredSections[currentFeature].description}</p>
            <button className="shop-now-btn">
              SHOP NOW
            </button>
          </div>
          <div className="featured-image">
            <img src={featuredSections[currentFeature].image} alt={featuredSections[currentFeature].title} />
          </div>
        </div>

        <div className="featured-nav">
          {featuredSections.map((_, index) => (
            <button
              key={index}
              className={`nav-dot ${index === currentFeature ? 'active' : ''}`}
              onClick={() => setCurrentFeature(index)}
            />
          ))}
        </div>
      </div>
      
<div className="latest-products">
  <div className="container">
    <h2 className="section-title">Latest Products</h2>
    
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-item">
          <div className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <button 
                className={`favorite-btn ${favorites.has(product.id) ? 'favorited' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(product.id);
                }}
              >
                ♥
              </button>
            </div>

            <div className="product-info-inside">
              <h3 className="product-title">{product.name}</h3>
              <div className="product-rating">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
                <span>({product.rating})</span>
              </div>
              <div className="product-price">${product.price}</div>
            </div>
          </div>

          <button 
            className="buy-now-btn"
            onClick={() => setSelectedProduct(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  </div>
</div>

<div className="featured-products">
  <div className="container">
    <h2 className="section-title">Featured Products</h2>
    <div className="featured-products-grid">
      <div className="featured-product-card">
        <div className="featured-product-image">
          <img src={dysonImage} alt="Dyson Airwrap" />
          <div className="featured-product-overlay">
            <h3 className="featured-product-title">Dyson Airwrap</h3>
            <p className="featured-product-subtitle">Premium hair styling tool for curls, waves, and smooth finishes.</p>
            <button className="featured-buy-now-btn">
              Buy Now <FaArrowUpRightFromSquare />
            </button>
          </div>
        </div>
      </div>

      <div className="featured-product-card">
        <div className="featured-product-image">
          <img src={appleWatchImage} alt="Apple Watch" />
          <div className="featured-product-overlay">
            <h3 className="featured-product-title">Apple Watch</h3>
            <p className="featured-product-subtitle">Rugged smartwatch built for outdoor adventures.</p>
            <button className="featured-buy-now-btn">
              Buy Now <FaArrowUpRightFromSquare />
            </button>
          </div>
        </div>
      </div>

      <div className="featured-product-card">
        <div className="featured-product-image">
          <img src={jblSpeakerImage} alt="JBL Flip 6" />
          <div className="featured-product-overlay">
            <h3 className="featured-product-title">JBL Flip 6</h3>
            <p className="featured-product-subtitle">Portable Bluetooth speaker with powerful sound, deep bass, and up to 12 hours of playtime.</p>
            <button className="featured-buy-now-btn">
              Buy Now <FaArrowUpRightFromSquare />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="gaming-experience-wrapper">
  <div className="gaming-experience">
    <div className="gaming-container">
      <div className="gaming-left">
        <img src={gamingLeft} alt="Gaming accessories" />
      </div>
      
      <div className="gaming-content">
        <h2 className="gaming-title">Level Up Your Gaming Experience</h2>
        <p className="gaming-subtitle">Discover premium gaming gear designed for performance and style</p>
      </div>
      
      <div className="gaming-right">
        <img src={gamingRight} alt="Gaming setup" />
      </div>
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
      
      {/* <ProductDetail 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      /> */}
    </div> 
  );
};

export default Home;