import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import { FaUser, FaEnvelope, FaShoppingBag, FaShoppingCart } from "react-icons/fa";
import Logo from "../assets/Layout/Brand/logo-colored.png";

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo - Home Page Link */}
        <Link to="/" className="logo-container">
          <img src={Logo} alt="Logo" className="logo" />
        </Link>

        {/* Search bar */}
        <div className="search-wrapper">
          <div className="search-group">
            <input type="text" placeholder="Search" className="search-input" />
            <select className="category-select">
              <option>All category</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Beauty</option>
            </select>
            <button className="search-btn">Search</button>
          </div>
        </div>

        {/* Icons with Correct Links */}
        <div className="icons-container">
          {/* Profile Icon */}
          <Link to="/profile" className="icon-item">
            <FaUser className="icon" />
            <span className="icon-label">Profile</span>
          </Link>

          {/* Messages Icon */}
          <Link to="/product/1" className="icon-item">
            <FaEnvelope className="icon" />
            <span className="icon-label">Messages</span>
          </Link>

          {/* ORDERS ICON - Product List Page */}
          <Link to="/products" className="icon-item">
            <FaShoppingBag className="icon" />
            <span className="icon-label">Orders</span>
          </Link>

          {/* Cart Icon */}
          <Link to="/cart" className="icon-item">
            <FaShoppingCart className="icon" />
            <span className="icon-label">My Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;