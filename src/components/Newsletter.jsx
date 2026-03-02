import React from "react";
import { FaEnvelope } from "react-icons/fa";
import "./Newsletter.css";

const Newsletter = () => {
  return (
    <div className="newsletter-section">
      <h2>Subscribe on our Newsletter</h2>
      <p>Get daily news on upcoming offers from many suppliers all over the world</p>
      <div className="newsletter-form">
        <div className="input-wrapper">
          <FaEnvelope className="email-icon" />
          <input type="email" placeholder="Email" />
        </div>
        <button>Subscribe</button>
      </div>
    </div>
  );
};

export default Newsletter;