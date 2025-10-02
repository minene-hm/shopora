import React, { useState } from 'react';
import './Kids.css';
import Navbar from '../components/Navbar';
import kidsNote1 from '../assets/kids-note1.png';
import kidsNote2 from '../assets/kids-note2.png';
import kidsNote3 from '../assets/kids-note3.png';
import kidsLatest1 from '../assets/kids-latest1.png';
import kidsLatest2 from '../assets/kids-latest2.png';
import kidsLatest3 from '../assets/kids-latest3.png';
import kidsSpecialOfferImage from '../assets/kids-special-offer.png';
import kidsSpecialOfferImage2 from '../assets/kids-special-offer-2.png';
import subscribeLeftImage from '../assets/subscribe-left.png';
import subscribeRightImage from '../assets/subscribe-right.png';
import boys1 from '../assets/boys1.png';
import boys2 from '../assets/boys2.png';
import boys3 from '../assets/boys3.png';
import boys4 from '../assets/boys4.png';
import boys5 from '../assets/boys5.png';
import boys6 from '../assets/boys6.png';
import boys7 from '../assets/boys7.png';
import boys8 from '../assets/boys8.png';
import boys9 from '../assets/boys9.png';
import boys10 from '../assets/boys10.png';
import boys11 from '../assets/boys11.png';
import boys12 from '../assets/boys12.png';
import girls1 from '../assets/girls1.png';
import girls2 from '../assets/girls2.png';
import girls3 from '../assets/girls3.png';
import girls4 from '../assets/girls4.png';
import girls5 from '../assets/girls5.png';
import girls6 from '../assets/girls6.png';
import girls7 from '../assets/girls7.png';
import girls8 from '../assets/girls8.png';
import girls9 from '../assets/girls9.png';
import girls10 from '../assets/girls10.png';
import girls11 from '../assets/girls11.png';
import girls12 from '../assets/girls12.png';
import girls13 from '../assets/girls13.png';
const Kids = () => {
  const [activeCategory, setActiveCategory] = useState('boys');
  const [productPage, setProductPage] = useState(0);
  const categories = [
    { id: 'boys', name: 'Boys', image: boys1 },
    { id: 'girls', name: 'Girls', image: girls1 },
  ];

  const products = {
    boys: [
      { id: 1, name: "2 years– 6 years", price: 40.99, image: boys1 },
      { id: 2, name: "From 6 months up to 2 years", price: 39.99, image: boys2 },
      { id: 3, name: "Available in sizes 6M – 24M", price: 34.99, image: boys3 },
      { id: 4, name: "Available in sizes 6M – 24M", price: 37.99, image: boys4 },
      { id: 5, name: "Available in sizes 10M – 2Y", price: 42.99, image: boys5 },
      { id: 6, name: "From 2 years up to 4 years", price: 50.99, image: boys6 },
      { id: 7, name: "From 5 years up to 10 years", price: 70.99, image: boys7 },
      { id: 8, name: "From 7 years up to 13 years", price: 61.99, image: boys8 },
      { id: 9, name: "From 6 years up to 9 years", price: 56.99, image: boys9 },
      { id: 10, name: "From 10 years up to 16 years", price: 80.99, image: boys10 },
      { id: 11, name: "From 11 years up to 17 years", price: 96.99, image: boys11 },
      { id: 12, name: "From 11 years up to 16 years", price: 82.99, image: boys12 },
    ],
    girls: [
      { id: 1, name: "From 2 years up to 5 years", price: 32.99, image: girls1 },
      { id: 2, name: "From 8 months up to 2 years", price: 27.99, image: girls2 },
      { id: 3, name: "For babies 6 months – 2 years", price: 49.99, image: girls3 },
      { id: 4, name: "For babies 6 months – 10 months", price: 48.99, image: girls4 },
      { id: 5, name: "For babies 6 months – 10 months", price: 45.99, image: girls5 },
      { id: 6, name: "From 10 years up to 12 years", price: 60.99, image: girls6 },
      { id: 7, name: "From 8 years up to 14 years", price: 65.99, image: girls7 },
      { id: 8, name: "From 10 years up to 15 years", price: 71.99, image: girls8 },
      { id: 9, name: "From 11 years up to 15 years", price: 82.99, image: girls9 },
      { id: 10, name: "From 12 years up to 17 years", price: 92.99, image: girls10 },
      { id: 11, name: "From 6 years up to 11 years", price: 66.99, image: girls11 },
      { id: 12, name: "From 9 years up to 17 years", price: 93.99, image: girls12 },
      { id: 13, name: "From 13 years up to 16 years", price: 50.99, image: girls13 },
    ],
  };

  const productsPerPage = 6;
  const totalProductPages = Math.ceil(products[activeCategory].length / productsPerPage);
  const visibleProducts = products[activeCategory].slice(
    productPage * productsPerPage,
    (productPage + 1) * productsPerPage
  );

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
    <div className="kids-page">
      <Navbar />

      <div className="kids-notes-section">
        <div className="kids-notes-container">
          <div className="kids-big-note">
            <div className="note-image">
              <img src={kidsNote1} alt="Premium Collection" />
            </div>
            <div className="note-content">
              <h3 className="note-title">KIDS STYLE</h3>
            </div>
          </div>

          <div className="kids-small-notes">
            <div className="kids-small-note">
              <div className="note-image">
                <img src={kidsNote2} alt="New Arrivals" />
              </div>
              <div className="note-content">
                <h3 className="note-title">NEW COLLECTION</h3>
              </div>
            </div>

            <div className="kids-small-note">
              <div className="note-image">
                <img src={kidsNote3} alt="Clearance" />
              </div>
              <div className="note-content">
                <h3 className="note-title">SUMMER SALE</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

<div className="kids-latest-drop-section">
  <div className="kids-floating-image">
    <img src={kidsLatest3} alt="Floating Kids Item" />
  </div>
  
  <div className="kids-latest-drop-container">
    <div className="kids-latest-drop-title">
      <h2>New Arrivals – For Little Ones</h2>
      <p>Discover our newest kids arrivals, carefully selected for comfort and style</p>
      <button className="kids-explore-btn">
        Explore Collection
      </button>
    </div>

    <div className="kids-latest-drop-images">
      <div className="kids-main-image">
        <img src={kidsLatest1} alt="Latest Kids Fashion" />
      </div>
      <div className="kids-image">
        <img src={kidsLatest2} alt="New Kids Arrival" />
      </div>
    </div>
  </div>
</div>

      <div className="kids-categories-section">
        <div className="kids-categories-container">
          <h2 className="kids-section-title">Kids' Collection</h2>

          <div className="kids-categories-nav">
            <div className="kids-categories-list">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`kids-category-btn ${activeCategory === category.id ? 'kids-active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="kids-products-grid">
            {visibleProducts.map(product => (
              <div key={product.id} className="kids-product-card">
                <div className="kids-product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="kids-product-info">
                  <h4>{product.name}</h4>
                  <p className="kids-product-price">${product.price}</p>
                  <button className="kids-add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>

          {totalProductPages > 1 && (
            <div className="kids-pagination">
              <button className="kids-pagination-arrow" onClick={prevProductPage} disabled={productPage === 0}>
                &#8249;
              </button>
              <span className="kids-pagination-info">
                Page {productPage + 1} of {totalProductPages}
              </span>
              <button className="kids-pagination-arrow" onClick={nextProductPage} disabled={productPage === totalProductPages - 1}>
                &#8250;
              </button>
            </div>
          )}
        </div>
      </div>

<div className="kids-special-offer-section">
  <div className="kids-special-banner">
    <div className="kids-offer-image-left">
      <img src={kidsSpecialOfferImage2} alt="Special Offer Left" />
    </div>
    
    <div className="kids-offer-content">
      <div className="kids-offer-text">
        <h3>Fun & Comfort Combined</h3>
        <p>Everything your little ones need for playtime and beyond</p>
        <button className="kids-shop-now-btn">
          Explore Collection <span className="kids-arrow-icon">→</span>
        </button>
      </div>
    </div>

    <div className="kids-offer-image">
      <img src={kidsSpecialOfferImage} alt="Special Offer" />
    </div>
  </div>
</div>

  <div className="subscribe-section">
  <div className="subscribe-left-image">
    <img src={subscribeLeftImage} alt="Subscribe Offer" />
  </div>
  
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
  
  <div className="subscribe-right-image">
    <img src={subscribeRightImage} alt="Subscribe Offer" />
  </div>
</div>
    </div>
  );
};

export default Kids;