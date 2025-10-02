import React, { useState } from 'react';
import './Tech.css';
import Navbar from '../components/Navbar';

import techImage from '../assets/tech-banner.png';
import cardImage1 from '../assets/card1.png';
import cardImage2 from '../assets/card2.png';
import kitchenImg1 from '../assets/kitchen1.png';
import kitchenImg2 from '../assets/kitchen2.png';
import kitchenImg3 from '../assets/kitchen3.png';
import kitchenImg4 from '../assets/kitchen4.png';
import kitchenImg5 from '../assets/kitchen5.png';
import kitchenImg6 from '../assets/kitchen6.png';
import kitchenImg7 from '../assets/kitchen7.png';
import kitchenImg8 from '../assets/kitchen8.png';
import kitchenImg9 from '../assets/kitchen9.png';
import gamingImg1 from '../assets/gaming1.png';
import gamingImg2 from '../assets/gaming2.png';
import gamingImg3 from '../assets/gaming3.png';
import gamingImg4 from '../assets/gaming4.png';
import gamingImg5 from '../assets/gaming5.png';
import gamingImg6 from '../assets/gaming6.png';
import gamingImg7 from '../assets/gaming7.png';
import gamingImg8 from '../assets/gaming8.png';
import gamingImg9 from '../assets/gaming9.png';
import gamingImg10 from '../assets/gaming10.png';
import menImg1 from '../assets/men1.png';
import menImg2 from '../assets/men2.png';
import menImg3 from '../assets/men3.png';
import menImg4 from '../assets/men4.png';
import menImg5 from '../assets/men5.png';
import womenImg1 from '../assets/women1.png';
import womenImg2 from '../assets/women2.png';
import womenImg3 from '../assets/women3.png';
import womenImg4 from '../assets/women4.png';
import womenImg5 from '../assets/women5.png';
import womenImg6 from '../assets/women6.png';
import kidsImg1 from '../assets/kids1.png';
import kidsImg2 from '../assets/kids2.png';
import kidsImg3 from '../assets/kids3.png';
import kidsImg4 from '../assets/kids4.png';
import photographyImg1 from '../assets/photography1.png';
import photographyImg2 from '../assets/photography2.png';
import photographyImg3 from '../assets/photography3.png';
import photographyImg4 from '../assets/photography4.png';
import specialOfferImage from '../assets/special-offer.png';
import specialOfferNotification from '../assets/offer-notification.png';

const Tech = () => {
  const [activeCategory, setActiveCategory] = useState('kitchen');
  const [categoryPage, setCategoryPage] = useState(0);
  const [productPage, setProductPage] = useState(0);
  const [showSpecialOffer, setShowSpecialOffer] = useState(true);
  
  const categories = [
    { id: 'kitchen', name: 'Kitchen', image: kitchenImg1 },
    { id: 'gaming', name: 'Gaming', image: gamingImg1 },
    { id: 'men', name: 'Men', image: menImg1 },
    { id: 'women', name: 'Women', image: womenImg1 },
    { id: 'kids', name: 'Kids', image: kidsImg1 },
    { id: 'photography', name: 'Photography', image: photographyImg1 },
  ];

  const products = {
    kitchen: [
      { id: 1, name: "Smart Blender", price: 129.99, image: kitchenImg1  },
      { id: 2, name: "Air Fryer", price: 89.99, image: kitchenImg2 },
      { id: 3, name: "Coffee Maker", price: 149.99, image:kitchenImg3  },
      { id: 4, name: "Food Processor", price: 79.99, image: kitchenImg4  },
      { id: 5, name: "Stand Mixer", price: 199.99, image: kitchenImg5  },
      { id: 6, name: "Toaster Oven", price: 69.99, image: kitchenImg6  },
      { id: 7, name: "Electric Kettle", price: 49.99, image: kitchenImg7  },
      { id: 8, name: "Slow Cooker", price: 59.99, image: kitchenImg8  },
      { id: 9, name: "Blender Bottle", price: 19.99, image: kitchenImg9  },
    ],
    gaming: [
      { id: 1, name: "Gaming Headset", price: 129.99, image: gamingImg1  },
      { id: 2, name: "Gaming Mouse", price: 89.99, image: gamingImg2  },
      { id: 3, name: "Gaming Keyboard", price: 149.99, image: gamingImg3 },
      { id: 4, name: "Game Controller", price: 79.99, image: gamingImg4  },
      { id: 5, name: "Gaming Chair", price: 199.99, image: gamingImg5 },
      { id: 6, name: "VR Headset", price: 299.99, image: gamingImg6 },
      { id: 7, name: "Gaming Monitor", price: 349.99, image: gamingImg7 },
      { id: 8, name: "Headset Stand", price: 29.99, image: gamingImg8 },
      { id: 9, name: "Cable Manager", price: 19.99, image: gamingImg9  },
      { id: 10, name: "LED Strip Lights", price: 34.99, image: gamingImg10 },
    ],
    men: [
      { id: 1, name: "Sports Smartwatch with Earphones", price: 199.99, image: menImg1  },
      { id: 2, name: " Black Smart watch", price: 89.99, image: menImg2  },
      { id: 3, name: "ErgonBand for Smart watch", price: 149.99, image: menImg3},
      { id: 4, name: "White Smart watch", price: 79.99, image: menImg4 },
      { id: 5, name: "SAMSUNG S 25 ULTRA", price: 799, image: menImg5 },
    ],
    women: [
      { id: 1, name: "Pink Computer Stand", price: 17.99, image: womenImg1 },
      { id: 2, name: "BETE Cordless Led Nail Lamp", price: 115, image: womenImg2  },
      { id: 3, name: "Hot Air Styler", price: 200, image: womenImg3  },
      { id: 4, name: "Medicube Age-R Booster", price: 399, image: womenImg4  },
      { id: 5, name: "Derma Skin Roller", price: 9, image: womenImg5  },
      { id: 6, name: "Cleaning Brush Face", price: 8.75, image: womenImg6 },
    ],
    kids: [
      { id: 1, name: "Wireless headphones", price: 34.99, image: kidsImg1 },
      { id: 2, name: "Kids Smart Watch", price: 74.99, image: kidsImg2 },
      { id: 3, name: "Kids Tablet", price: 139.99, image: kidsImg3 },
      { id: 4, name: "Nintendo Switch", price: 399.99, image: kidsImg4 },
    ],
    photography: [
      { id: 1, name: "Drone Camera ", price: 500, image: photographyImg1 },
      { id: 2, name: "LED Video Light ", price: 500, image: photographyImg2 },
      { id: 3, name: "Wireless Microphone", price: 500, image: photographyImg3 },
      { id: 4, name: "Canon Camera", price: 500, image: photographyImg4 },
    ],
  };

  const categoriesPerPage = 4;
  const totalCategoryPages = Math.ceil(categories.length / categoriesPerPage);
  const visibleCategories = categories.slice(
    categoryPage * categoriesPerPage,
    (categoryPage + 1) * categoriesPerPage
  );

  const productsPerPage = 6;
  const totalProductPages = Math.ceil(products[activeCategory].length / productsPerPage);
  const visibleProducts = products[activeCategory].slice(
    productPage * productsPerPage,
    (productPage + 1) * productsPerPage
  );

  const nextCategoryPage = () => {
    setCategoryPage((prev) => (prev + 1) % totalCategoryPages);
  };

  const prevCategoryPage = () => {
    setCategoryPage((prev) => (prev - 1 + totalCategoryPages) % totalCategoryPages);
  };

  const nextProductPage = () => {
    setProductPage((prev) => (prev + 1) % totalProductPages);
  };

  const prevProductPage = () => {
    setProductPage((prev) => (prev - 1 + totalProductPages) % totalProductPages);
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setProductPage(0);
  };

  return (
    <div className="tech-page">
      <Navbar />
      
      <div className="tech-banner-wrapper">
        <div className="tech-banner">
          <div className="tech-container">
            <div className="tech-content">
              <p className="tech-subtitle">Rich Watch</p>
              <h2 className="tech-title">FLAT 25% OFF</h2> 
              <p className="tech-subtitle">At $99-Only For Today</p>
            </div>
            
            <div className="tech-image">
              <img src={techImage} alt="Tech products" />
            </div>
          </div>
        </div>
      </div>

      <div className="tech-cards-section">
        <div className="tech-cards-container">
          <div className="tech-card">
            <div className="tech-card-content">
              <h3 className="tech-card-title">New Arrival</h3>
              <p className="tech-card-subtitle">ARTEM HYDROFLEX BLUE WHITE STITCH SAILCLOTH </p>
            </div>
            <div className="tech-card-image">
              <img src={cardImage1} alt="Smartphones" />
            </div>
          </div>

          <div className="tech-card">
            <div className="tech-card-content">
              <h3 className="tech-card-title">Best Deal</h3>
              <p className="tech-card-subtitle"> Screen Protector for Apple Watch</p>
            </div>
            <div className="tech-card-image">
              <img src={cardImage2} alt="Audio equipment" />
            </div>
          </div>
        </div>
      </div>

      <div className="tech-categories-section">
        <div className="tech-categories-container">
          <h2 className="tech-section-title">All Products</h2>

          <div className="tech-categories-nav">
            <button className="tech-nav-arrow tech-left-arrow" onClick={prevCategoryPage} disabled={categoryPage === 0}>&#8249;</button>
            
            <div className="tech-categories-list">
              {visibleCategories.map(category => (
                <button
                  key={category.id}
                  className={`tech-category-btn ${activeCategory === category.id ? 'tech-active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
            
            <button className="tech-nav-arrow tech-right-arrow" onClick={nextCategoryPage} disabled={categoryPage === totalCategoryPages - 1}>&#8250;</button>
          </div>
          
          <div className="tech-products-grid">
            {visibleProducts.map(product => (
              <div key={product.id} className="tech-product-card">
                <div className="tech-product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="tech-product-info">
                  <h4>{product.name}</h4>
                  <p className="tech-product-price">${product.price}</p>
                  <button className="tech-add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
          
          {totalProductPages > 1 && (
            <div className="tech-pagination">
              <button className="tech-pagination-arrow" onClick={prevProductPage} disabled={productPage === 0}>
                &#8249;
              </button>
              <span className="tech-pagination-info">
                Page {productPage + 1} of {totalProductPages}
              </span>
              <button className="tech-pagination-arrow" onClick={nextProductPage} disabled={productPage === totalProductPages - 1}>
                &#8250;
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="tech-special-offer-section">
        <div className="tech-special-banner">
          <div className="tech-offer-content">
            <div className="tech-offer-text">
              <h3>UP TO 25% DISCOUNT</h3>
              <p>Check It Out</p>
              <button className="tech-shop-now-btn">
                Shop Now <span className="tech-arrow-icon">→</span>
              </button>
            </div>
          </div>
          <div className="tech-offer-image">
            <img src={specialOfferImage} alt="Special Offer" />
          </div>
        </div>
      </div>

      <div className="tech-subscribe-section">
        {showSpecialOffer && (
          <div className="tech-offer-notification">
            <div className="tech-notification-content">
              <div className="tech-notification-image">
                <img src={specialOfferNotification} alt="Special Offer" />
                <div className="tech-notification-overlay">Special Offer!</div>
              </div>
            </div>
            <button className="tech-close-btn" onClick={() => setShowSpecialOffer(false)}>
              ×
            </button>
          </div>
        )}
        
        <div className="tech-subscribe-container">
          <h2 className="tech-subscribe-title">Subscribe Now & Get 20% Off</h2>
          <p className="tech-subscribe-text">Enter your email below to receive your discount code</p>
          <div className="tech-subscribe-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="tech-email-input"
            />
            <button className="tech-subscribe-btn">Subscribe</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Tech;