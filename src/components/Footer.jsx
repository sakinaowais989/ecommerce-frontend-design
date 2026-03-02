import React from "react";
import "./Footer.css";
import Logo from "../assets/Layout/Brand/logo-colored.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaAngleDown } from "react-icons/fa";
import AppStore from "../assets/Layout/Misc/market-button.png";
import GooglePlay from "../assets/Layout/Misc/Group.png";
import UKFlag from "../assets/Layout1/Image/flags/US@2x.png";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Footer Content */}
      <div className="footer-top">
        {/* Brand section */}
        <div className="footer-brand">
          <img src={Logo} alt="Brand Logo" className="footer-logo" />
          <p>Best information about the company gives here But now Lorem Ipsum is</p>
          
          <div className="social-icons">
            <FaFacebookF className="social-icon" />
            <FaTwitter className="social-icon" />
            <FaLinkedinIn className="social-icon" />
            <FaInstagram className="social-icon" />
            <FaYoutube className="social-icon" />
          </div>
        </div>

        {/* About Section */}
        <div className="footer-section">
          <h4 className="section-title">About</h4>
          <ul>
            <li>About Us</li>
            <li>Find Store</li>
            <li>Category</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* Partnership Section */}
        <div className="footer-section">
          <h4 className="section-title">Partnership</h4>
          <ul>
            <li>About Us</li>
            <li>Find Store</li>
            <li>Category</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* Information Section */}
        <div className="footer-section">
          <h4 className="section-title">Information</h4>
          <ul>
            <li>Help Center</li>
            <li>Money Refund</li>
            <li>Shopping</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* For Users Section */}
        <div className="footer-section">
          <h4 className="section-title">For Users</h4>
          <ul>
            <li>Login</li>
            <li>Register</li>
            <li>Settings</li>
            <li>My Orders</li>
          </ul>
        </div>

        {/* Get App Section */}
        <div className="footer-section get-app">
          <h4 className="section-title">Get App</h4>
          <div className="app-images">
            <img src={AppStore} alt="App Store" className="app-store-img" />
            <img src={GooglePlay} alt="Google Play" className="google-play-img" />
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 E-Commerce</p>
        <div className="footer-country">
          <img src={UKFlag} alt="UK Flag" />
          <span>English</span>
          <FaAngleDown className="dropdown-icon" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;