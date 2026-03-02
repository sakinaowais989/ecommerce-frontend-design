import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Profile.css';

// Import icons
import { FaHeart, FaStar, FaRegStar, FaStarHalfAlt, FaAngleDown, FaAngleUp, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Import images - 6 products with exact paths
import Image33 from "../assets/Image/tech/image 33.png"; // Smartphone
import Image23 from "../assets/Image/tech/image 23.png"; // GoPro/Action Camera
import Image32 from "../assets/Image/tech/image 32.png"; // Tablet
import Image34 from "../assets/Image/tech/image 34.png"; // Another gadget
import WatchImg from "../assets/watch.png"; // Smart watch
import Image86 from "../assets/Image/tech/image 86.png"; // Headphones

// Import view icons
import GridViewIcon from "../assets/gridview.png";
import ListViewIcon from "../assets/listview.png";

const Profile = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  
  // Dropdown states for Category, Brand, Features
  const [openCategories, setOpenCategories] = useState(false);
  const [openBrands, setOpenBrands] = useState(false);
  const [openFeatures, setOpenFeatures] = useState(false);
  
  // Selected filter values
  const [selectedCategory, setSelectedCategory] = useState('Mobile Accessory');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  
  // Memory filters (checkboxes)
  const [selectedMemory, setSelectedMemory] = useState([]);
  const [showAllMemory, setShowAllMemory] = useState(false);
  
  // Price range
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  
  // Condition (radio)
  const [selectedCondition, setSelectedCondition] = useState('any');
  
  // Rating filters (checkboxes)
  const [selectedRatings, setSelectedRatings] = useState([]);

  // Category options
  const categories = ['Mobile Accessories', 'Electronics', 'Smartphones', 'Modern Tech', 'Laptops', 'Tablets', 'Wearables'];
  
  // Brand options
  const brands = ['Samsung', 'Apple', 'Sony', 'Google', 'GoPro', 'Dell', 'HP', 'Lenovo'];
  
  // Feature options
  const features = ['Metallic', 'Plastic Cover', '8GB RAM', 'Super Power', 'Large Memory', 'Waterproof', 'Wireless', '5G Enabled'];
  
  // Memory options
  const memoryOptions = ['8GB Ram', '16GB Ram', '32GB Ram', '64GB Ram', '128GB Ram', '256GB Ram', 'Super power', 'Large Memory'];
  const visibleMemoryOptions = showAllMemory ? memoryOptions : memoryOptions.slice(0, 4);

  // Rating options
  const ratingOptions = [5, 4, 3, 2];

  // Products data - 6 products with specified images
  const products = [
    { 
      id: 1, 
      img: Image23, 
      title: "GoPro HERO6 4K Action Camera - Black", 
      price: 998.00, 
      oldPrice: 1299.00, 
      rating: 4.8, 
      reviews: 245,
      freeShipping: true,
      description: "4K Video • Waterproof • 12MP Photos • Built-in WiFi",
      memory: "64GB Ram",
      category: "Electronics",
      brand: "GoPro",
      features: ["Waterproof", "Wireless"]
    },
    { 
      id: 2, 
      img: Image33, 
      title: "Samsung Galaxy S23 Ultra Smartphone", 
      price: 1199.99, 
      oldPrice: 1399.99, 
      rating: 4.8, 
      reviews: 356,
      freeShipping: true,
      description: "200MP Camera • 8K Video • 5,000mAh Battery • S Pen",
      memory: "256GB Ram",
      category: "Smartphones",
      brand: "Samsung",
      features: ["Metallic", "5G Enabled"]
    },
    { 
      id: 3, 
      img: Image32, 
      title: "iPad Pro 12.9-inch - M2 Chip", 
      price: 1099.99, 
      oldPrice: 1299.99, 
      rating: 4.9, 
      reviews: 203,
      freeShipping: true,
      description: "M2 chip • Liquid Retina XDR • 5G • Face ID",
      memory: "128GB Ram",
      category: "Tablets",
      brand: "Apple",
      features: ["Metallic", "Large Memory"]
    },
    { 
      id: 4, 
      img: Image34, 
      title: "Sony WH-1000XM5 Headphones", 
      price: 399.99, 
      oldPrice: 499.99, 
      rating: 4.9, 
      reviews: 312,
      freeShipping: true,
      description: "Noise Cancelling • 30hr Battery • LDAC Support",
      memory: "32GB Ram",
      category: "Electronics",
      brand: "Sony",
      features: ["Wireless", "Plastic Cover"]
    },
    { 
      id: 5, 
      img: WatchImg, 
      title: "Apple Watch Series 8 - GPS + Cellular", 
      price: 499.99, 
      oldPrice: 599.99, 
      rating: 4.7, 
      reviews: 189,
      freeShipping: false,
      description: "Blood Oxygen • ECG • Sleep Tracking • Always-On Display",
      memory: "32GB Ram",
      category: "Wearables",
      brand: "Apple",
      features: ["Waterproof", "Wireless"]
    },
    { 
      id: 6, 
      img: Image86, 
      title: "Bose QuietComfort 45 Headphones", 
      price: 329.99, 
      oldPrice: 379.99, 
      rating: 4.7, 
      reviews: 278,
      freeShipping: true,
      description: "Noise Cancelling • 24hr Battery • Bluetooth 5.1",
      memory: "16GB Ram",
      category: "Electronics",
      brand: "Sony",
      features: ["Wireless", "Plastic Cover"]
    }
  ];

  // Toggle functions
  const toggleCategories = () => setOpenCategories(!openCategories);
  const toggleBrands = () => setOpenBrands(!openBrands);
  const toggleFeatures = () => setOpenFeatures(!openFeatures);

  // Handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setOpenCategories(false);
  };

  // Handle brand checkbox
  const handleBrandChange = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  // Handle feature checkbox
  const handleFeatureChange = (feature) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  // Handle memory checkbox
  const handleMemoryChange = (memory) => {
    if (selectedMemory.includes(memory)) {
      setSelectedMemory(selectedMemory.filter(m => m !== memory));
    } else {
      setSelectedMemory([...selectedMemory, memory]);
    }
  };

  // Handle rating checkbox
  const handleRatingChange = (rating) => {
    if (selectedRatings.includes(rating)) {
      setSelectedRatings(selectedRatings.filter(r => r !== rating));
    } else {
      setSelectedRatings([...selectedRatings, rating]);
    }
  };

  // Handle price range change
  const handleMinPriceChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setMinPrice(value);
    setPriceRange([value, maxPrice]);
  };

  const handleMaxPriceChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setMaxPrice(value);
    setPriceRange([minPrice, value]);
  };

  const handlePriceRangeSlider = (e) => {
    const value = parseInt(e.target.value);
    setMaxPrice(value);
    setPriceRange([minPrice, value]);
  };

  const applyPriceFilter = () => {
    setPriceRange([minPrice, maxPrice]);
  };

  // Handle condition radio
  const handleConditionChange = (condition) => {
    setSelectedCondition(condition);
  };

  // Filter products based on selected filters
  const filteredProducts = products.filter(product => {
    // Category filter
    if (selectedCategory !== 'Mobile Accessory' && product.category !== selectedCategory) {
      return false;
    }
    
    // Brand filter
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }
    
    // Features filter
    if (selectedFeatures.length > 0) {
      const hasFeature = selectedFeatures.some(feature => product.features.includes(feature));
      if (!hasFeature) return false;
    }
    
    // Memory filter
    if (selectedMemory.length > 0 && !selectedMemory.includes(product.memory)) {
      return false;
    }
    
    // Price filter
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    
    // Rating filter
    if (selectedRatings.length > 0) {
      const matchesRating = selectedRatings.some(rating => product.rating >= rating);
      if (!matchesRating) return false;
    }
    
    // Condition filter (simulated)
    if (selectedCondition !== 'any') {
      if (selectedCondition === 'refurbished' && product.id % 3 !== 0) return false;
      if (selectedCondition === 'brand new' && product.id % 2 !== 0) return false;
      if (selectedCondition === 'old items' && product.id % 4 !== 0) return false;
    }
    
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  // Render stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="star-filled" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star-half" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="star-empty" />);
    }

    return stars;
  };

  return (
    <div className="profile-page">
      <div className="full-container">
        {/* ===== 1️⃣ BREADCRUMB ===== */}
        <div className="breadcrumb-gap-zero">
          <div className="breadcrumb-left">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/profile" className="breadcrumb-link">Profile</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">My Products</span>
          </div>
        </div>

        {/* ===== 2️⃣ TOP CONTROL BAR ===== */}
        <div className="control-bar-simple">
          <div className="control-left-simple">
            <span className="items-count">{filteredProducts.length} items found</span>
          </div>
          <div className="control-right-simple">
            <div className="featured-dropdown">
              <select 
                className="featured-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            <div className="view-icons">
              <img 
                src={GridViewIcon} 
                alt="Grid View" 
                className={`view-icon ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              />
              <img 
                src={ListViewIcon} 
                alt="List View" 
                className={`view-icon ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              />
            </div>
          </div>
        </div>

        {/* ===== MAIN LAYOUT WITH SIDEBAR AND GRID ===== */}
        <div className="main-layout">
          {/* ===== LEFT SIDEBAR FILTERS ===== */}
          <div className="filters-sidebar-up">
            
            {/* Categories Section */}
            <div className="filter-section">
              <div className="filter-header" onClick={toggleCategories}>
                <span className="filter-title">Categories</span>
                <span className="filter-arrow">
                  {openCategories ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openCategories && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {categories.map((category, index) => (
                      <li 
                        key={index} 
                        className={`filter-item ${selectedCategory === category ? 'selected' : ''}`}
                        onClick={() => handleCategorySelect(category)}
                      >
                        {category}
                      </li>
                    ))}
                    <li className="see-all">See All</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Brands Section */}
            <div className="filter-section">
              <div className="filter-header" onClick={toggleBrands}>
                <span className="filter-title">Brands</span>
                <span className="filter-arrow">
                  {openBrands ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openBrands && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {brands.map((brand, index) => (
                      <li key={index} className="filter-checkbox">
                        <label>
                          <input 
                            type="checkbox" 
                            checked={selectedBrands.includes(brand)}
                            onChange={() => handleBrandChange(brand)}
                          />
                          <span>{brand}</span>
                        </label>
                      </li>
                    ))}
                    <li className="see-all">See All</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Features Section */}
            <div className="filter-section">
              <div className="filter-header" onClick={toggleFeatures}>
                <span className="filter-title">Features</span>
                <span className="filter-arrow">
                  {openFeatures ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openFeatures && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {features.map((feature, index) => (
                      <li key={index} className="filter-checkbox">
                        <label>
                          <input 
                            type="checkbox" 
                            checked={selectedFeatures.includes(feature)}
                            onChange={() => handleFeatureChange(feature)}
                          />
                          <span>{feature}</span>
                        </label>
                      </li>
                    ))}
                    <li className="see-all">See All</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Memory Filters */}
            <div className="filter-section">
              <div className="filter-header">
                <span className="filter-title">Memory</span>
              </div>
              <div className="filter-content">
                <ul className="filter-list">
                  {visibleMemoryOptions.map((memory, index) => (
                    <li key={index} className="filter-checkbox">
                      <label>
                        <input 
                          type="checkbox" 
                          checked={selectedMemory.includes(memory)}
                          onChange={() => handleMemoryChange(memory)}
                        />
                        <span>{memory}</span>
                      </label>
                    </li>
                  ))}
                  <li className="see-all" onClick={() => setShowAllMemory(!showAllMemory)}>
                    {showAllMemory ? 'See Less' : 'See All'}
                  </li>
                </ul>
              </div>
            </div>

            {/* Price Range */}
            <div className="filter-section">
              <div className="filter-header">
                <span className="filter-title">Price Range</span>
              </div>
              <div className="filter-content">
                <div className="price-slider-container">
                  <input 
                    type="range" 
                    min="0" 
                    max="2000" 
                    value={maxPrice}
                    onChange={handlePriceRangeSlider}
                    className="price-slider"
                  />
                  <div className="price-inputs-row">
                    <div className="price-input-group">
                      <label>Min</label>
                      <input 
                        type="number" 
                        value={minPrice} 
                        onChange={handleMinPriceChange}
                        className="price-input-small"
                      />
                    </div>
                    <div className="price-input-group">
                      <label>Max</label>
                      <input 
                        type="number" 
                        value={maxPrice} 
                        onChange={handleMaxPriceChange}
                        className="price-input-small"
                      />
                    </div>
                    <button className="apply-price-btn-small" onClick={applyPriceFilter}>Apply</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Condition */}
            <div className="filter-section">
              <div className="filter-header">
                <span className="filter-title">Condition</span>
              </div>
              <div className="filter-content">
                <ul className="filter-list">
                  <li className="filter-radio">
                    <label>
                      <input 
                        type="radio" 
                        name="condition" 
                        value="any"
                        checked={selectedCondition === 'any'}
                        onChange={() => handleConditionChange('any')}
                      />
                      <span>Any</span>
                    </label>
                  </li>
                  <li className="filter-radio">
                    <label>
                      <input 
                        type="radio" 
                        name="condition" 
                        value="refurbished"
                        checked={selectedCondition === 'refurbished'}
                        onChange={() => handleConditionChange('refurbished')}
                      />
                      <span>Refurbished</span>
                    </label>
                  </li>
                  <li className="filter-radio">
                    <label>
                      <input 
                        type="radio" 
                        name="condition" 
                        value="brand new"
                        checked={selectedCondition === 'brand new'}
                        onChange={() => handleConditionChange('brand new')}
                      />
                      <span>Brand new</span>
                    </label>
                  </li>
                  <li className="filter-radio">
                    <label>
                      <input 
                        type="radio" 
                        name="condition" 
                        value="old items"
                        checked={selectedCondition === 'old items'}
                        onChange={() => handleConditionChange('old items')}
                      />
                      <span>Old items</span>
                    </label>
                  </li>
                </ul>
              </div>
            </div>

            {/* Ratings */}
            <div className="filter-section">
              <div className="filter-header">
                <span className="filter-title">Ratings</span>
              </div>
              <div className="filter-content">
                <ul className="filter-list">
                  {ratingOptions.map((rating, index) => (
                    <li key={index} className="filter-checkbox">
                      <label>
                        <input 
                          type="checkbox" 
                          checked={selectedRatings.includes(rating)}
                          onChange={() => handleRatingChange(rating)}
                        />
                        <span className="rating-stars-filter">
                          {[...Array(5)].map((_, i) => (
                            <FaStar 
                              key={i} 
                              className={i < rating ? 'star-filled' : 'star-empty'} 
                            />
                          ))}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ===== 2️⃣ RIGHT SIDE – 6 PRODUCT CARDS ===== */}
          <div className="products-grid-main">
            <div className="products-grid-6-horizontal">
              {paginatedProducts.map(product => (
                <div key={product.id} className="product-card-6">
                  {/* ❤️ Wishlist icon (top right) */}
                  <button className="wishlist-btn-6">
                    <FaHeart />
                  </button>
                  
                  {/* Product Image */}
                  <div className="product-image-6">
                    <img src={product.img} alt={product.title} />
                  </div>
                  
                  {/* Product Details */}
                  <div className="product-details-6">
                    <h3 className="product-title-6">{product.title}</h3>
                    
                    {/* Price */}
                    <div className="product-price-6">
                      <span className="current-price-6">${product.price.toFixed(2)}</span>
                      {product.oldPrice && (
                        <span className="old-price-6">${product.oldPrice.toFixed(2)}</span>
                      )}
                    </div>
                    
                    {/* Rating + orders count */}
                    <div className="product-rating-6">
                      <div className="stars-6">
                        {renderStars(product.rating)}
                      </div>
                      <span className="rating-count-6">({product.reviews})</span>
                    </div>
                    
                    {/* Free Shipping (green text) */}
                    {product.freeShipping && (
                      <div className="free-shipping-6">✓ Free Shipping</div>
                    )}
                    
                    {/* Description (2 lines) */}
                    <p className="product-description-6">{product.description}</p>
                    
                    {/* "View details" link */}
                    <Link to={`/product/${product.id}`} className="view-details-6">
                      View details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* ===== PAGINATION ===== */}
            {filteredProducts.length > 0 && (
              <div className="pagination-container">
                <div className="items-per-page">
                  <span>Show</span>
                  <select 
                    value={itemsPerPage} 
                    onChange={handleItemsPerPageChange}
                    className="items-per-page-select"
                  >
                    <option value="6">6</option>
                    <option value="12">12</option>
                    <option value="18">18</option>
                  </select>
                  <span>per page</span>
                </div>
                
                <div className="pagination-controls">
                  <button 
                    className="pagination-arrow" 
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    <FaChevronLeft />
                  </button>
                  
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      className={`pagination-page ${currentPage === i + 1 ? 'active' : ''}`}
                      onClick={() => handlePageChange(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                  
                  <button 
                    className="pagination-arrow"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;