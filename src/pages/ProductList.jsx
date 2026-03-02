import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductList.css';

// Import images
import GrayTShirt from "../assets/gray t shirt.png";
import DarkFront from "../assets/dark front.png";
import LightFront from "../assets/light front.png";
import DarkFold from "../assets/dark fold.png";
import ManGray from "../assets/man gray.png";
import FoldShirt from "../assets/fold shirt.png";
import SupplierImage from "../assets/R.png";
import VectorIcon from "../assets/Vector.png";
import SoldIcon from "../assets/sold.png";
import GermanFlag from "../assets/Layout1/Image/flags/DE@2x.png";
import CartBanner from "../assets/cart banner.png";

// ✅ ONLY ONE ICON - Supplier Icon (JPG)
import SupplierIcon from "../assets/supplier icon.jpg";

// Related Products Images
import BlueWallet from "../assets/Layout/alibaba/Image/cloth/image 24.png";
import WatchImg from "../assets/watch.png";
import WhiteHeadphones from "../assets/Image/tech/image 86.png";
import JeansShorts from "../assets/Layout/alibaba/Image/cloth/Bitmap (2).png";
import KettleImg from "../assets/Layout/alibaba/Image/tech/image 85.png";
import HomeApplianceImg from "../assets/homeapplience.png";

// You May Like Images
import MensTShirt from "../assets/Layout/alibaba/Image/cloth/Bitmap.png";
import PoloConstante from "../assets/Layout/alibaba/Image/cloth/2 1.png";
import AppleWatch from "../assets/watch.png";
import BasketCrew from "../assets/Layout/alibaba/Image/cloth/image 30.png";
import NewSummerMens from "../assets/Layout/alibaba/Image/cloth/image 26.png";

const ProductList = () => {
  const [selectedImage, setSelectedImage] = useState(GrayTShirt);
  const [activeTab, setActiveTab] = useState('description');

  // Product data
  const product = {
    title: "Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle",
    price: 98.00,
    rating: 4.5,
    reviews: 32,
    sold: 154,
    material: "100% Cotton"
  };

  // Supplier data
  const supplier = {
    name: "Guanjoi Trading LLC",
    location: "Berlin, Germany",
    responseTime: "2-3 hours",
    orders: "12.5K+",
    rating: 4.8,
    verified: true,
    shipping: "Worldwide shipping"
  };

  // Related Products
  const relatedProducts = [
    { id: 1, img: BlueWallet, title: "Blue wallet for men", price: 34.00 },
    { id: 2, img: WatchImg, title: "Smart watch", price: 49.99 },
    { id: 3, img: WhiteHeadphones, title: "White headphones", price: 29.99 },
    { id: 4, img: JeansShorts, title: "Jeans shorts", price: 24.99 },
    { id: 5, img: KettleImg, title: "Electric kettle", price: 39.99 },
    { id: 6, img: HomeApplianceImg, title: "Home appliance", price: 89.99 }
  ];

  // You May Like Products
  const youMayLike = [
    { id: 1, img: MensTShirt, title: "Men's T-shirt sleeve", price: 19.99 },
    { id: 2, img: PoloConstante, title: "Polo constate", price: 29.99 },
    { id: 3, img: AppleWatch, title: "Apple watch", price: 199.99 },
    { id: 4, img: BasketCrew, title: "Basket crew", price: 34.99 },
    { id: 5, img: NewSummerMens, title: "New summer men's", price: 24.99 }
  ];

  // Product images array
  const productImages = [
    { id: 1, src: GrayTShirt, alt: "Gray T-Shirt" },
    { id: 2, src: DarkFront, alt: "Dark Front" },
    { id: 3, src: LightFront, alt: "Light Front" },
    { id: 4, src: DarkFold, alt: "Dark Fold" },
    { id: 5, src: ManGray, alt: "Man Gray" },
    { id: 6, src: FoldShirt, alt: "Fold Shirt" }
  ];

  return (
    <div className="productlist-page">
      <div className="container">
        {/* Breadcrumb - NO GAP (margin-bottom: 0) */}
        <div className="breadcrumb-container">
          <div className="breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/products/clothing" className="breadcrumb-link">Clothing</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/products/mens-wear" className="breadcrumb-link">Men's Wear</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-link summer-text">Summer Collection</span>
          </div>
        </div>

        {/* Main Product Container */}
        <div className="product-main-container">
          {/* Left Column - Images */}
          <div className="product-images-column">
            <div className="main-image-container">
              <img src={selectedImage} alt="Product" className="main-image" />
            </div>
            <div className="thumbnail-images-six">
              {productImages.map((img) => (
                <div 
                  key={img.id} 
                  className={`thumbnail ${selectedImage === img.src ? 'active' : ''}`}
                  onClick={() => setSelectedImage(img.src)}
                >
                  <img src={img.src} alt={img.alt} />
                </div>
              ))}
            </div>
          </div>

          {/* Middle Column - Product Info */}
          <div className="product-info-column">
            <div className="stock-badge">
              <span className="green-tick">✓</span>
              <span className="stock-text">In stock</span>
            </div>

            <h1 className="product-title">{product.title}</h1>

            <div className="rating-layout">
              <div className="stars">
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star half">★</span>
              </div>
              <span className="rating-number">{product.rating}</span>
              <span className="gray-dot">•</span>
              <div className="reviews-icon">
                <img src={VectorIcon} alt="Reviews" className="icon-img" />
                <span className="reviews-count">{product.reviews} reviews</span>
              </div>
              <span className="gray-dot">•</span>
              <div className="sold-icon">
                <img src={SoldIcon} alt="Sold" className="icon-img" />
                <span className="sold-count">{product.sold} sold</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="price-box">
              <div className="prices-inline">
                <div className="price-item">
                  <span className="dollar-sign">$</span>
                  <span className="price-amount" style={{ color: '#FA3434' }}>{product.price.toFixed(2)}</span>
                </div>
                <div className="price-item">
                  <span className="dollar-sign">$</span>
                  <span className="price-amount" style={{ color: '#1C1C1C' }}>90.00</span>
                </div>
                <div className="price-item">
                  <span className="dollar-sign">$</span>
                  <span className="price-amount" style={{ color: '#1C1C1C' }}>78.00</span>
                </div>
              </div>
              <div className="pcs-ranges">
                <span className="pcs-range" style={{ color: '#606060' }}>50-100 pcs</span>
                <span className="pcs-separator" style={{ color: '#BDC1C8' }}>|</span>
                <span className="pcs-range" style={{ color: '#606060' }}>100-700 pcs</span>
                <span className="pcs-separator" style={{ color: '#BDC1C8' }}>|</span>
                <span className="pcs-range" style={{ color: '#606060' }}>700+ pcs</span>
              </div>
            </div>

            <div className="divider-line"></div>

            <div className="details-vertical">
              <div className="detail-item">
                <span className="detail-label">Type:</span>
                <span className="detail-value">Classic shoes</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Material:</span>
                <span className="detail-value">{product.material}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Design:</span>
                <span className="detail-value">Modern</span>
              </div>
            </div>

            <div className="divider-line"></div>

            <div className="details-horizontal">
              <div className="horizontal-item">
                <span className="horizontal-label">Customization:</span>
                <span className="horizontal-value">Customized logo and design custom packages</span>
              </div>
              <div className="horizontal-item">
                <span className="horizontal-label">Protection:</span>
                <span className="horizontal-value">Refund</span>
              </div>
              <div className="horizontal-item">
                <span className="horizontal-label">Warranty:</span>
                <span className="horizontal-value">1 year</span>
              </div>
            </div>
          </div>

          {/* Right Column - Supplier Box - ONLY ONE ICON (Top) */}
          <div className="supplier-box">
            <div className="supplier-header">
              {/* ✅ ONLY ONE ICON - Supplier Icon (JPG) */}
              <img src={SupplierIcon} alt="Supplier" className="supplier-header-icon" />
              <span className="supplier-title">Supplier</span>
            </div>

            <div className="supplier-name-large">
              {supplier.name}
            </div>

            {/* ✅ REMOVED - Extra icon from here
            
            <div className="supplier-image-container">
              <img src={SupplierImage} alt="Supplier" className="supplier-image" />
            </div> */}

            {/* Germany Flag and Location */}
            <div className="supplier-row">
              <span className="row-icon">
                <img src={GermanFlag} alt="Germany" className="flag-icon" />
              </span>
              <span className="row-text">Germany, Berlin</span>
            </div>

            {/* Verified Seller */}
            <div className="supplier-row">
              <span className="row-icon">✓</span>
              <span className="row-text">Verified Seller</span>
            </div>

            {/* Worldwide Shipping */}
            <div className="supplier-row">
              <span className="row-icon">🌍</span>
              <span className="row-text">Worldwide shipping</span>
            </div>

            {/* Send Inquiry Button */}
            <button className="inquiry-btn">Send Inquiry</button>

            {/* Seller Profile Button */}
            <button className="profile-btn">Seller Profile</button>

            {/* Save for Later - Heart Outline Blue, White Inside */}
            <div className="save-for-later-centered">
              <span className="heart-outline-blue">♡</span>
              <span className="save-text">Save for later</span>
            </div>
          </div>
        </div>

        {/* Description and You May Like Side by Side */}
        <div className="description-with-sidebar">
          {/* Description Box - Left Side */}
          <div className="description-main-box">
            {/* Tabs Section */}
            <div className="tabs-section">
              <div className="tabs-header">
                <button 
                  className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                  onClick={() => setActiveTab('reviews')}
                >
                  Reviews
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'shipping' ? 'active' : ''}`}
                  onClick={() => setActiveTab('shipping')}
                >
                  Shipping
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
                  onClick={() => setActiveTab('about')}
                >
                  About Seller
                </button>
              </div>

              <div className="tab-content">
                {activeTab === 'description' && (
                  <div className="description-content">
                    <p className="description-text">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Half Gray Half White Box */}
            <div className="half-gray-half-white">
              <div className="gray-half">
                <div className="specs-list">
                  <div className="spec-item">
                    <span className="spec-label">Model</span>
                    <span className="dotted-line"></span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Style</span>
                    <span className="dotted-line"></span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Certificate</span>
                    <span className="dotted-line"></span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Size</span>
                    <span className="dotted-line"></span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Memory</span>
                    <span className="dotted-line"></span>
                  </div>
                </div>
              </div>

              <div className="white-half">
                <div className="specs-details">
                  <div className="detail-row">Eight Seven, Eight Six, Eight Six Seven</div>
                  <div className="detail-row">Classic Style</div>
                  <div className="detail-row">ISO Eight Nine Eight Nine, Two One Two One Two</div>
                  <div className="detail-row">Thirty Four mm x Forty mm x Nineteen mm</div>
                  <div className="detail-row">Thirty Six GB RAM</div>
                </div>
              </div>
            </div>

            {/* Feature List */}
            <div className="feature-list">
              <div className="feature-item">
                <span className="tick-icon">✓</span>
                <span className="feature-text">Some great feature name here</span>
              </div>
              <div className="feature-item">
                <span className="tick-icon">✓</span>
                <span className="feature-text">Lorem ipsum dolor sit amet consectetur</span>
              </div>
              <div className="feature-item">
                <span className="tick-icon">✓</span>
                <span className="feature-text">Another great feature name here</span>
              </div>
              <div className="feature-item">
                <span className="tick-icon">✓</span>
                <span className="feature-text">One more amazing feature here</span>
              </div>
            </div>
          </div>

          {/* You May Like - Right Sidebar */}
          <div className="you-may-like-sidebar">
            <h2 className="sidebar-title">You may like</h2>
            <div className="you-may-like-list">
              {youMayLike.map(item => (
                <div key={item.id} className="you-may-like-card">
                  <div className="you-may-like-image">
                    <img src={item.img} alt={item.title} />
                  </div>
                  <div className="you-may-like-info">
                    <h3 className="you-may-like-title">{item.title}</h3>
                    <p className="you-may-like-price">
                      <span className="dollar-sign-small">$</span>
                      <span className="price-value">{item.price.toFixed(2)}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products - Below Description */}
        <div className="related-products-section">
          <h2 className="section-title">Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map(product => (
              <div key={product.id} className="related-product-card">
                <div className="related-product-image">
                  <img src={product.img} alt={product.title} />
                </div>
                <h3 className="related-product-title">{product.title}</h3>
                <p className="related-product-price">${product.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Banner */}
        <div className="cart-banner">
          <img src={CartBanner} alt="Cart Banner" className="banner-image" />
        </div>
      </div>
    </div>
  );
};

export default ProductList;