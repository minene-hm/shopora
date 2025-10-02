import React, { useState } from 'react';
import './Women.css';

import womenNote1 from '../assets/women-note1.png';
import womenNote2 from '../assets/women-note2.png';
import womenNote3 from '../assets/women-note3.png';
import womenLatest1 from '../assets/women-latest1.png'; 
import womenLatest2 from '../assets/women-latest2.png'; 
import womenSpecialOfferImage from '../assets/women-special-offer.png';
import img1 from '../assets/women.png';
import img2 from '../assets/womenimg2.png';
import img3 from '../assets/womenimg3.png';
import img4 from '../assets/womenimg4.png';
import img5 from '../assets/womenimg5.png';
import img6 from '../assets/womenimg6.png';
import img7 from '../assets/womenimg7.png';
import img8 from '../assets/womenimg8.png';
import img9 from '../assets/womenimg9.png';
import img10 from '../assets/womenimg10.png';
import img11 from '../assets/womenimg11.png';
import img12 from '../assets/womenimg12.png';
import img13 from '../assets/womenimg13.png';
import img14 from '../assets/womenimg14.png';
import img15 from '../assets/womenimg15.png';
import img16 from '../assets/womenimg16.png';
import img17 from '../assets/womenimg17.png';
import img18 from '../assets/womenimg18.png';
import img19 from '../assets/womenimg19.png';
import img20 from '../assets/womenimg20.png';
import img21 from '../assets/womenimg21.png';
import img22 from '../assets/womenimg22.png';
import img23 from '../assets/womenimg23.png';
import image1 from '../assets/image1.png';
import image2 from '../assets/image2.png';
import image3 from '../assets/image3.png';
import image4 from '../assets/image4.png';
import image5 from '../assets/image5.png';
import image6 from '../assets/image6.png';
import image7 from '../assets/image7.png';
import image8 from '../assets/image8.png';
import image9 from '../assets/image9.png';
import image10 from '../assets/image10.png';
import image11 from '../assets/image11.png';
import image12 from '../assets/image12.png';
import image13 from '../assets/image13.png';
import womenSpecialOfferImage2 from '../assets/women-special-offer-2.png';
import tripleBanner1 from '../assets/triple-banner-1.png';
import tripleBanner2 from '../assets/triple-banner-2.png';
import tripleBanner3 from '../assets/triple-banner-3.png';
import tripleBanner4 from '../assets/triple-banner-4.png'; 

const Women = () => {
  const [productPage, setProductPage] = useState(0);
  const [newCollectionPage, setNewCollectionPage] = useState(0);
  const allProducts = [
    { id: 1, name: "Slouchy Loose Mid-Length Jacket", price: 129.99, image: img1 },
    { id: 2, name: " Scarf", price: 39.99, image: img2 },
    { id: 3, name: "2 Piece Outfits Sweatsuit Mock Neck", price: 39.99, image: img3 },
    { id: 4, name: "Spring Loose Fit Two-piece Set", price: 39.99, image: img4 },
    { id: 5, name: "Winter Mid Jacket", price: 39.99, image: img5 },
    { id: 6, name: "Nike 2 Pieces Set", price: 39.99, image: img6 },
    { id: 7, name: "Tracksuit Bottoms", price: 39.99, image: img7 },
    { id: 8, name: "Sweat-Shirt", price: 39.99, image: img8 },
    { id: 9, name: "Baggy Jeans", price: 39.99, image: img9 },
    { id: 10, name: "Polo Shirt", price: 39.99, image: img10 },
    { id: 11, name: "Pink Real Madrid Jersey", price: 39.99, image: img11 },
    { id: 12, name: "3 Pieces Formal Suit ", price: 39.99, image: img12 },
    { id: 13, name: "Formal Dress ", price: 39.99, image: img13 },
    { id: 14, name: "Jean Dress ", price: 39.99, image: img14 },
    { id: 15, name: "Leather Jacket ", price: 39.99, image: img15 },
    { id: 16, name: "Nike Set ", price: 39.99, image: img16 },
    { id: 17, name: "Nike Zoom", price: 39.99, image: img17 },
    { id: 18, name: "Adidas Swift Run", price: 39.99, image: img18 },
    { id: 19, name: "Adidas Jacket", price: 39.99, image: img19 },
    { id: 20, name: "Occasion Dress", price: 39.99, image: img20 },
    { id: 21, name: "Summer Casual Dress", price: 39.99, image: img21 },
    { id: 22, name: "Louboutin High Heels", price: 39.99, image: img22 },
    { id: 23, name: "Zara High Heels", price: 39.99, image: img23 },
  ];

  const newCollectionProducts = [
    { id: 24, price: 299.99, image: image1 },
    { id: 25, price: 200.99, image: image2 },
    { id: 26, price: 159.99, image: image3 },
    { id: 27, price: 178.99, image: image4 },
    { id: 28, price: 250, image: image5 },
    { id: 29, price: 249.99, image: image6 },
    { id: 30, price: 260.99, image: image7 },
    { id: 31, price: 279.99, image: image8 },
    { id: 32, price: 200.99, image: image9 },
    { id: 33, price: 221.99, image: image10 },
    { id: 34, price: 209.99, image: image11 },
    { id: 35, price: 50.99, image: image12 },
    { id: 36, price: 71.99, image: image13 },
  ];

  const productsPerPage = 6;
  const totalProductPages = Math.ceil(allProducts.length / productsPerPage);
  const visibleProducts = allProducts.slice(
    productPage * productsPerPage,
    (productPage + 1) * productsPerPage
  );

  const newCollectionPerPage = 5;
  const totalNewCollectionPages = Math.ceil(newCollectionProducts.length / newCollectionPerPage);
  const visibleNewCollection = newCollectionProducts.slice(
    newCollectionPage * newCollectionPerPage,
    (newCollectionPage + 1) * newCollectionPerPage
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

  const nextNewCollectionPage = () => {
    if (newCollectionPage < totalNewCollectionPages - 1) {
      setNewCollectionPage(prev => prev + 1);
    }
  };

  const prevNewCollectionPage = () => {
    if (newCollectionPage > 0) {
      setNewCollectionPage(prev => prev - 1);
    }
  };

  return (
    <div className="women-page">
      <div className="women-notes-section">
        <div className="women-notes-container">
          <div className="women-big-note">
            <div className="note-image">
              <img src={womenNote1} alt="Premium Collection" />
            </div>
            <div className="note-content">
              <h3 className="note-title">EXPRESS YOUR STYLE</h3>
            </div>
          </div>

          <div className="women-small-notes">
            <div className="women-small-note">
              <div className="note-image">
                <img src={womenNote2} alt="New Arrivals" />
              </div>
              <div className="note-content">
                <h3 className="note-title">NEW COLLECTION</h3>
              </div>
            </div>

            <div className="women-small-note">
              <div className="note-image">
                <img src={womenNote3} alt="Clearance" />
              </div>
              <div className="note-content">
                <h3 className="note-title">AUTUMN SALE</h3>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="women-latest-drop-section">
        <div className="women-latest-drop-container">
          <div className="women-latest-drop-title">
            <h2>Latest Drop – Just for You</h2>
            <p>Discover our newest arrivals, carefully selected to elevate your style</p>
            <button className="women-explore-btn">
              Explore Collection
            </button>
          </div>

          <div className="women-latest-drop-images">
            <div className="women-main-image">
              <img src={womenLatest1} alt="Latest Fashion" />
            </div>
            <div className="women-image">
              <img src={womenLatest2} alt="New Arrival" />
            </div>
          </div>
        </div>
      </div>

      <div className="women-categories-section">
        <div className="women-categories-container">
          <h2 className="women-section-title">Women's Collection</h2>
          
          <div className="women-products-grid">
            {visibleProducts.map(product => (
              <div key={product.id} className="women-product-card">
                <div className="women-product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="women-product-info">
                  <h4>{product.name}</h4>
                  <p className="women-product-price">${product.price}</p>
                  <button className="women-add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
          
          {allProducts.length > 6 && (
            <div className="women-pagination">
              <button 
                className="women-pagination-arrow" 
                onClick={prevProductPage} 
                disabled={productPage === 0}
              >
                &#8249;
              </button>
              <span className="women-pagination-info">
                Page {productPage + 1} of {totalProductPages}
              </span>
              <button 
                className="women-pagination-arrow" 
                onClick={nextProductPage} 
                disabled={productPage === totalProductPages - 1}
              >
                &#8250;
              </button>
            </div>
          )}
        </div>
      </div>


<div className="women-triple-banner-section">
  <div className="women-triple-banner-container">
    <div className="women-banner-item women-banner-right">
      <img src={tripleBanner1} alt="Banner 1" />
    </div>

    <div className="women-banner-item women-banner-center-1">
      <img src={tripleBanner2} alt="Banner 2" />
    </div>

    <div className="women-banner-item women-banner-center-2">
      <img src={tripleBanner3} alt="Banner 3" />
    </div>
       <div className="women-banner-item women-banner-left">
      <img src={tripleBanner4} alt="Banner 4" />
    </div>
  </div>
</div>


      <div className="women-new-collection-section">
        <div className="women-categories-container">
          <h2 className="women-section-title">New Collection</h2>
          
          <div className="women-new-collection-grid">
            {visibleNewCollection.map(product => (
              <div key={product.id} className="women-product-card">
                <div className="women-product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="women-product-info">
                  <h4>{product.name}</h4>
                  <p className="women-product-price">${product.price}</p>
                  <button className="women-add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>

          {newCollectionProducts.length > 5 && (
            <div className="women-pagination">
              <button 
                className="women-pagination-arrow" 
                onClick={prevNewCollectionPage} 
                disabled={newCollectionPage === 0}
              >
                &#8249;
              </button>
              <span className="women-pagination-info">
                Page {newCollectionPage + 1} of {totalNewCollectionPages}
              </span>
              <button 
                className="women-pagination-arrow" 
                onClick={nextNewCollectionPage} 
                disabled={newCollectionPage === totalNewCollectionPages - 1}
              >
                &#8250;
              </button>
            </div>
          )}
        </div>
      </div>

   <div className="women-special-offer-section">
  <div className="women-special-banner">
    <div className="women-offer-image-left">
      <img src={womenSpecialOfferImage2} alt="Special Offer Left" />
    </div>
    
    <div className="women-offer-content">
      <div className="women-offer-text">
        <h3>Comfort Meets Flexibility</h3>
        <p>From warm-up to cool-down, stay comfortable in every movement.</p>
        <button className="women-shop-now-btn">
          Explore Collection <span className="women-arrow-icon">→</span>
        </button>
      </div>
    </div>

    <div className="women-offer-image">
      <img src={womenSpecialOfferImage} alt="Special Offer" />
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

export default Women;