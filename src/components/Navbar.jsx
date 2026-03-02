import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import Flag from "../assets/Layout1/Image/flags/DE@2x.png";

const Navbar = () => {
  const navigate = useNavigate();
  // State for dropdowns
  const [openDropdown, setOpenDropdown] = useState(null);
  // State for mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toggle dropdown
  const toggleDropdown = (dropdown) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(dropdown);
    }
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setOpenDropdown(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // Stop propagation to prevent closing when clicking inside dropdown
  const handleDropdownClick = (e) => {
    e.stopPropagation();
  };

  // Navigation handlers
  const goToHome = () => {
    navigate('/');
    setMobileMenuOpen(false);
  };

  const goToProducts = () => {
    navigate('/products');
    setMobileMenuOpen(false);
  };

  const goToHotOffers = () => {
    navigate('/products?offer=hot');
    setMobileMenuOpen(false);
  };

  const goToCategory = (category) => {
    navigate(`/products/${category}`);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  // Help dropdown options
  const goToHelpOption = (option) => {
    navigate(`/help/${option}`);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    console.log(`Help option selected: ${option}`);
  };

  // Flag image error handling
  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <nav className="navbar">
      {/* Hamburger Icon - Before All Categories */}
      <div className="hamburger-icon" onClick={toggleMobileMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu Items with Links */}
      <ul className={`menu-items ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <li>
          <span onClick={goToProducts} className="clickable menu-text">All Categories</span>
        </li>
        
        <li onClick={goToHotOffers} className="clickable">
          <span className="menu-text">Hot Offers</span>
        </li>
        <li onClick={goToProducts} className="clickable">
          <span className="menu-text">Gift Boxes</span>
        </li>
        <li onClick={goToProducts} className="clickable">
          <span className="menu-text">Projects</span>
        </li>
        <li onClick={goToProducts} className="clickable">
          <span className="menu-text">Menu Item</span>
        </li>
        
        {/* Help Dropdown - Moved here from Categories */}
        <li className="dropdown-container">
          <div 
            className="dropdown-trigger"
            onClick={(e) => { e.stopPropagation(); toggleDropdown('help'); }}
          >
            <span className="menu-text">Help</span>
            <span className="dropdown-arrow">{openDropdown === 'help' ? '▲' : '▼'}</span>
          </div>
          
          {/* Help Dropdown Menu */}
          {openDropdown === 'help' && (
            <div className="dropdown-menu" onClick={handleDropdownClick}>
              <ul>
                <li><span onClick={() => goToHelpOption('faq')}>FAQ</span></li>
                <li><span onClick={() => goToHelpOption('contact')}>Contact Us</span></li>
                <li><span onClick={() => goToHelpOption('shipping')}>Shipping Info</span></li>
                <li><span onClick={() => goToHelpOption('returns')}>Returns</span></li>
                <li><span onClick={() => goToHelpOption('size-guide')}>Size Guide</span></li>
                <li><span onClick={() => goToHelpOption('support')}>Customer Support</span></li>
              </ul>
            </div>
          )}
        </li>
      </ul>

      {/* Right Section with Icons and Links */}
      <div className="right-section">
        {/* Language Dropdown */}
        <div className="dropdown-container">
          <div 
            className="dropdown-trigger"
            onClick={(e) => { e.stopPropagation(); toggleDropdown('language'); }}
          >
            <span className="language-text">English</span>
            <span className="dropdown-arrow">{openDropdown === 'language' ? '▲' : '▼'}</span>
          </div>
          
          {openDropdown === 'language' && (
            <div className="dropdown-menu right-aligned" onClick={handleDropdownClick}>
              <ul>
                <li><button onClick={() => console.log('English selected')}>English</button></li>
                <li><button onClick={() => console.log('Hindi selected')}>Hindi</button></li>
                <li><button onClick={() => console.log('Spanish selected')}>Spanish</button></li>
                <li><button onClick={() => console.log('French selected')}>French</button></li>
              </ul>
            </div>
          )}
        </div>

        {/* Currency Dropdown */}
        <div className="dropdown-container">
          <div 
            className="dropdown-trigger"
            onClick={(e) => { e.stopPropagation(); toggleDropdown('currency'); }}
          >
            <span>USD</span>
            <span className="dropdown-arrow">{openDropdown === 'currency' ? '▲' : '▼'}</span>
          </div>
          
          {openDropdown === 'currency' && (
            <div className="dropdown-menu right-aligned" onClick={handleDropdownClick}>
              <ul>
                <li><button onClick={() => console.log('USD selected')}>USD - US Dollar</button></li>
                <li><button onClick={() => console.log('EUR selected')}>EUR - Euro</button></li>
                <li><button onClick={() => console.log('GBP selected')}>GBP - British Pound</button></li>
                <li><button onClick={() => console.log('INR selected')}>INR - Indian Rupee</button></li>
              </ul>
            </div>
          )}
        </div>

        {/* Ship To Dropdown */}
        <div className="dropdown-container">
          <div 
            className="dropdown-trigger"
            onClick={(e) => { e.stopPropagation(); toggleDropdown('shipto'); }}
          >
            <img src={Flag} alt="Flag" className="flag" onError={handleImageError} />
            <span>Ship To</span>
            <span className="dropdown-arrow">{openDropdown === 'shipto' ? '▲' : '▼'}</span>
          </div>
          
          {openDropdown === 'shipto' && (
            <div className="dropdown-menu right-aligned" onClick={handleDropdownClick}>
              <ul>
                <li><button onClick={() => console.log('United States selected')}>🇺🇸 United States</button></li>
                <li><button onClick={() => console.log('United Kingdom selected')}>🇬🇧 United Kingdom</button></li>
                <li><button onClick={() => console.log('Canada selected')}>🇨🇦 Canada</button></li>
                <li><button onClick={() => console.log('Australia selected')}>🇦🇺 Australia</button></li>
                <li><button onClick={() => console.log('Germany selected')}>🇩🇪 Germany</button></li>
                <li><button onClick={() => console.log('India selected')}>🇮🇳 India</button></li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;