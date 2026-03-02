import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

// Import icons
import { FaHeart, FaStar, FaRegStar, FaStarHalfAlt, FaAngleDown, FaAngleUp, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Import images
import GrayTShirt from "../assets/gray t shirt.png";
import BlueIphone from "../assets/blue iphone.png";
import LaptopImg from "../assets/laptop.png";
import MobileImg from "../assets/mobile.png";
import WatchImg from "../assets/watch.png";
import CameraImg from "../assets/Image/tech/6.png";
import TabletImg from "../assets/Image/tech/image 32.png";
import SmartPhoneImg from "../assets/Image/tech/image 33.png";
import HeadphoneImg from "../assets/Image/tech/image 86.png";

// Import view icons
import GridViewIcon from "../assets/gridview.png";
import ListViewIcon from "../assets/listview.png";

const Products = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Dropdown states
  const [openCategories, setOpenCategories] = useState(false);
  const [openBrands, setOpenBrands] = useState(false);
  const [openFeatures, setOpenFeatures] = useState(false);
  const [openPrice, setOpenPrice] = useState(false);
  const [openCondition, setOpenCondition] = useState(false);
  const [openRating, setOpenRating] = useState(false);
  const [openManufacturer, setOpenManufacturer] = useState(false);
  
  // Selected filter values
  const [selectedCategory, setSelectedCategory] = useState('Mobile Accessory');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState('All Prices');
  const [selectedCondition, setSelectedCondition] = useState('All Conditions');
  const [selectedRating, setSelectedRating] = useState('All Ratings');
  const [selectedManufacturer, setSelectedManufacturer] = useState('All Manufacturers');

  // Products data with details
  const products = [
    { 
      id: 1, 
      img: GrayTShirt, 
      title: "Men's Cotton T-Shirt Regular Fit", 
      price: 49.99, 
      oldPrice: 79.99, 
      rating: 4.5, 
      reviews: 128,
      details: "100% Cotton • Regular Fit • Multiple Colors • Machine Wash"
    },
    { 
      id: 2, 
      img: BlueIphone, 
      title: "iPhone 13 Pro Max - 256GB", 
      price: 1099.99, 
      oldPrice: 1299.99, 
      rating: 4.8, 
      reviews: 356,
      details: "6.7-inch Display • A15 Bionic • Triple Camera • 5G Enabled"
    },
    { 
      id: 3, 
      img: LaptopImg, 
      title: "Gaming Laptop RTX 3060", 
      price: 1299.99, 
      oldPrice: 1599.99, 
      rating: 4.7, 
      reviews: 203,
      details: "16GB RAM • 512GB SSD • RTX 3060 • 144Hz Display"
    },
    { 
      id: 4, 
      img: MobileImg, 
      title: "Samsung Galaxy S23 Ultra", 
      price: 1199.99, 
      oldPrice: 1399.99, 
      rating: 4.6, 
      reviews: 189,
      details: "200MP Camera • 8K Video • 5000mAh Battery • S Pen"
    },
    { 
      id: 5, 
      img: WatchImg, 
      title: "Apple Watch Series 8", 
      price: 399.99, 
      oldPrice: 499.99, 
      rating: 4.7, 
      reviews: 312,
      details: "GPS + Cellular • Blood Oxygen • ECG • Sleep Tracking"
    },
    { 
      id: 6, 
      img: CameraImg, 
      title: "Sony Alpha A7 III Camera", 
      price: 1999.99, 
      oldPrice: 2299.99, 
      rating: 4.9, 
      reviews: 156,
      details: "24.2MP Full-Frame • 4K Video • 5-Axis Stabilization"
    }
  ];

  // Category options
  const categories = ['Mobile Accessories', 'Electronics', 'Smartphones', 'Modern Tech', 'Laptops', 'Tablets', 'Wearables'];
  
  // Brand options
  const brands = ['Samsung', 'Apple', 'Huawei', 'Oppo', 'Lenovo', 'Dell', 'Sony', 'Google'];
  
  // Feature options
  const features = ['Metallic', 'Plastic Cover', '8GB RAM', 'Super Power', 'Large Memory', 'Waterproof', 'Wireless', '5G Enabled'];
  
  // Price options
  const priceRanges = ['Under $50', '$50 - $100', '$100 - $500', '$500 - $1000', 'Over $1000'];
  
  // Condition options
  const conditions = ['New', 'Used - Like New', 'Used - Good', 'Refurbished', 'Open Box'];
  
  // Rating options
  const ratings = ['5 Stars', '4 Stars & Up', '3 Stars & Up', '2 Stars & Up', '1 Star & Up'];
  
  // Manufacturer options
  const manufacturers = ['Apple Inc.', 'Samsung Electronics', 'Sony Corporation', 'Google LLC', 'Microsoft Corp', 'Lenovo Group', 'Huawei Technologies'];

  // Toggle functions
  const toggleCategories = () => setOpenCategories(!openCategories);
  const toggleBrands = () => setOpenBrands(!openBrands);
  const toggleFeatures = () => setOpenFeatures(!openFeatures);
  const togglePrice = () => setOpenPrice(!openPrice);
  const toggleCondition = () => setOpenCondition(!openCondition);
  const toggleRating = () => setOpenRating(!openRating);
  const toggleManufacturer = () => setOpenManufacturer(!openManufacturer);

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

  // Handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setOpenCategories(false);
  };

  // Handle price selection
  const handlePriceSelect = (price) => {
    setSelectedPrice(price);
    setOpenPrice(false);
  };

  // Handle condition selection
  const handleConditionSelect = (condition) => {
    setSelectedCondition(condition);
    setOpenCondition(false);
  };

  // Handle rating selection
  const handleRatingSelect = (rating) => {
    setSelectedRating(rating);
    setOpenRating(false);
  };

  // Handle manufacturer selection
  const handleManufacturerSelect = (manufacturer) => {
    setSelectedManufacturer(manufacturer);
    setOpenManufacturer(false);
  };

  // Remove filter tag
  const removeFilter = (type, value) => {
    if (type === 'brand') {
      setSelectedBrands(selectedBrands.filter(b => b !== value));
    } else if (type === 'feature') {
      setSelectedFeatures(selectedFeatures.filter(f => f !== value));
    } else if (type === 'category') {
      setSelectedCategory('Mobile Accessory');
    } else if (type === 'price') {
      setSelectedPrice('All Prices');
    } else if (type === 'condition') {
      setSelectedCondition('All Conditions');
    } else if (type === 'rating') {
      setSelectedRating('All Ratings');
    } else if (type === 'manufacturer') {
      setSelectedManufacturer('All Manufacturers');
    }
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedCategory('Mobile Accessory');
    setSelectedBrands([]);
    setSelectedFeatures([]);
    setSelectedPrice('All Prices');
    setSelectedCondition('All Conditions');
    setSelectedRating('All Ratings');
    setSelectedManufacturer('All Manufacturers');
  };

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Get all active filters for tags
  const getActiveFilters = () => {
    const filters = [];
    
    if (selectedCategory !== 'Mobile Accessory') {
      filters.push({ type: 'category', label: selectedCategory });
    }
    
    selectedBrands.forEach(brand => {
      filters.push({ type: 'brand', label: brand });
    });
    
    selectedFeatures.forEach(feature => {
      filters.push({ type: 'feature', label: feature });
    });
    
    if (selectedPrice !== 'All Prices') {
      filters.push({ type: 'price', label: selectedPrice });
    }
    
    if (selectedCondition !== 'All Conditions') {
      filters.push({ type: 'condition', label: selectedCondition });
    }
    
    if (selectedRating !== 'All Ratings') {
      filters.push({ type: 'rating', label: selectedRating });
    }
    
    if (selectedManufacturer !== 'All Manufacturers') {
      filters.push({ type: 'manufacturer', label: selectedManufacturer });
    }
    
    return filters;
  };

  const activeFilters = getActiveFilters();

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
    <div className="products-page">
      <div className="full-container">
        {/* ===== 1️⃣ BREADCRUMB - GAP 0 WITH NAVBAR ===== */}
        <div className="breadcrumb-gap-zero">
          <div className="breadcrumb-left">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/clothing" className="breadcrumb-link">Clothing</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/mens-wear" className="breadcrumb-link">Mens Wear</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Summer Clothing</span>
          </div>
        </div>

        {/* ===== 2️⃣ TOP CONTROL BAR ===== */}
        <div className="control-bar-simple">
          <div className="control-left-simple">
            <span className="items-count">12,911 items in Mobile Accessory</span>
          </div>
          <div className="control-right-simple">
            <div className="featured-dropdown">
              <select 
                className="featured-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)} // ✅ FIXED: Added onChange handler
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

        {/* ===== 3️⃣ SELECTED FILTERS ROW ===== */}
        {activeFilters.length > 0 && (
          <div className="filter-tags-row">
            <div className="filter-tags">
              {activeFilters.map((filter, index) => (
                <div key={index} className="filter-tag">
                  <span>{filter.label}</span>
                  <FaTimes onClick={() => removeFilter(filter.type, filter.label)} />
                </div>
              ))}
            </div>
            <button className="clear-all-link" onClick={clearAllFilters}>
              Clear all
            </button>
          </div>
        )}

        {/* ===== MAIN LAYOUT WITH SIDEBAR AND GRID ===== */}
        <div className="main-layout">
          {/* ===== 4️⃣ LEFT SIDEBAR FILTERS ===== */}
          <div className="filters-sidebar-up">
            {/* A) Categories Section */}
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

            {/* B) Brands Section */}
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
                            onChange={() => handleBrandChange(brand)} // ✅ FIXED: Added onChange handler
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

            {/* C) Features Section */}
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
                            onChange={() => handleFeatureChange(feature)} // ✅ FIXED: Added onChange handler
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

            {/* D) Price Range Dropdown */}
            <div className="filter-section">
              <div className="filter-header" onClick={togglePrice}>
                <span className="filter-title">Price Range</span>
                <span className="filter-arrow">
                  {openPrice ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openPrice && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {priceRanges.map((price, index) => (
                      <li 
                        key={index} 
                        className={`filter-item ${selectedPrice === price ? 'selected' : ''}`}
                        onClick={() => handlePriceSelect(price)}
                      >
                        {price}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* E) Condition Dropdown */}
            <div className="filter-section">
              <div className="filter-header" onClick={toggleCondition}>
                <span className="filter-title">Condition</span>
                <span className="filter-arrow">
                  {openCondition ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openCondition && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {conditions.map((condition, index) => (
                      <li 
                        key={index} 
                        className={`filter-item ${selectedCondition === condition ? 'selected' : ''}`}
                        onClick={() => handleConditionSelect(condition)}
                      >
                        {condition}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* F) Ratings Dropdown */}
            <div className="filter-section">
              <div className="filter-header" onClick={toggleRating}>
                <span className="filter-title">Ratings</span>
                <span className="filter-arrow">
                  {openRating ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openRating && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {ratings.map((rating, index) => (
                      <li 
                        key={index} 
                        className={`filter-item ${selectedRating === rating ? 'selected' : ''}`}
                        onClick={() => handleRatingSelect(rating)}
                      >
                        {rating}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* G) Manufacturer Dropdown */}
            <div className="filter-section">
              <div className="filter-header" onClick={toggleManufacturer}>
                <span className="filter-title">Manufacturer</span>
                <span className="filter-arrow">
                  {openManufacturer ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </div>
              {openManufacturer && (
                <div className="filter-content">
                  <ul className="filter-list">
                    {manufacturers.map((manufacturer, index) => (
                      <li 
                        key={index} 
                        className={`filter-item ${selectedManufacturer === manufacturer ? 'selected' : ''}`}
                        onClick={() => handleManufacturerSelect(manufacturer)}
                      >
                        {manufacturer}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* ===== 5️⃣ MAIN PRODUCTS GRID ===== */}
          <div className="products-grid-main">
            <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
              {products.map(product => (
                <div key={product.id} className="product-card-white">
                  <div className="product-image-white">
                    <img src={product.img} alt={product.title} />
                  </div>
                  <div className="product-info-white">
                    <h3 className="product-title">{product.title}</h3>
                    <div className="product-price-row">
                      <div className="price-info">
                        <span className="current-price">${product.price}</span>
                        <span className="old-price">${product.oldPrice}</span>
                      </div>
                      <button className="heart-button">
                        <FaHeart />
                      </button>
                    </div>
                    <div className="product-rating">
                      <div className="stars">
                        {renderStars(product.rating)}
                      </div>
                      <span className="rating-count">({product.reviews})</span>
                    </div>
                    <div className="product-details-text">
                      {product.details}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ===== 6️⃣ PAGINATION - 4 PAGES WITH LINKS ===== */}
            <div className="pagination-container">
              <button 
                className="pagination-arrow" 
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <FaChevronLeft />
              </button>
              
              <Link 
                to="/products" 
                className={`pagination-page ${currentPage === 1 ? 'active' : ''}`}
                onClick={() => handlePageChange(1)}
              >
                1
              </Link>
              
              <Link 
                to="/products" 
                className={`pagination-page ${currentPage === 2 ? 'active' : ''}`}
                onClick={() => {
                  handlePageChange(2);
                  // You can add logic here to load different products for page 2
                }}
              >
                2
              </Link>
              
              <Link 
                to="/products" 
                className={`pagination-page ${currentPage === 3 ? 'active' : ''}`}
                onClick={() => {
                  handlePageChange(3);
                  // You can add logic here to load different products for page 3
                }}
              >
                3
              </Link>
              
              <Link 
                to="/products" 
                className={`pagination-page ${currentPage === 4 ? 'active' : ''}`}
                onClick={() => {
                  handlePageChange(4);
                  // You can add logic here to load different products for page 4
                }}
              >
                4
              </Link>
              
              <button 
                className="pagination-arrow"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === 4}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;