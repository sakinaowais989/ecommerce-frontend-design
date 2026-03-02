import React, { useState } from "react";
import "./Cart.css";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import ClothImage from "../assets/Layout/alibaba/Image/cloth/Bitmap.png";
import LampImage from "../assets/lamp.png";
import ThirdImage from "../assets/Layout/alibaba/Image/cloth/image 26.png";
import BlackPhone from "../assets/black phone.png";
import BlueIphone from "../assets/blue iphone.png";
import WatchImage from "../assets/watch.png";
import LaptopImage from "../assets/laptop.png";
import CartBanner from "../assets/cart banner.png";
import SecurePaymentIcon from "../assets/secure paymnt.png";
import CustomerSupportIcon from "../assets/customer support.png";
import FreeDeliveryIcon from "../assets/free delivery.png";
import Icon7 from "../assets/7.png";
import PaymentIcon from "../assets/payment.png";
import PayPalIcon from "../assets/paypal.png";
import VisaIcon from "../assets/visa.png";
import ApplePayIcon from "../assets/apple pay.png";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "T-shirts with multiple colors, for men and lady",
      price: 78.99,
      image: ClothImage,
      size: "Medium",
      color: "Blue",
      material: "Plastic",
      seller: "Artel Market",
      quantity: 9
    },
    {
      id: 2,
      title: "Premium Cotton T-Shirt, Unisex Design",
      price: 45.50,
      image: LampImage,
      size: "Large",
      color: "Black",
      material: "Cotton",
      seller: "Fashion Hub",
      quantity: 5
    },
    {
      id: 3,
      title: "Sports Jersey, Breathable Fabric",
      price: 89.99,
      image: ThirdImage,
      size: "Small",
      color: "Red",
      material: "Polyester",
      seller: "Sportswear Co",
      quantity: 3
    }
  ]);

  const [savedItems, setSavedItems] = useState([
    {
      id: 4,
      title: "GoPro HERO6 4K Action Camera - Black",
      price: 99.50,
      image: BlackPhone,
    },
    {
      id: 5,
      title: "iPhone 12 Pro Max - Blue",
      price: 899.99,
      image: BlueIphone,
    },
    {
      id: 6,
      title: "Smart Watch Series 6 - Black",
      price: 299.99,
      image: WatchImage,
    },
    {
      id: 7,
      title: "MacBook Pro 13-inch - Silver",
      price: 1299.99,
      image: LaptopImage,
    }
  ]);

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(25.00);

  const handleQuantityChange = (id, newQuantity) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: parseInt(newQuantity) } : item
    ));
  };

  const handleRemove = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleRemoveAll = () => {
    setCartItems([]);
  };

  const handleSaveForLater = (id) => {
    const itemToSave = cartItems.find(item => item.id === id);
    setSavedItems([...savedItems, { ...itemToSave, id: Date.now() }]);
    handleRemove(id);
  };

  const handleMoveToCart = (id) => {
    const itemToMove = savedItems.find(item => item.id === id);
    setCartItems([...cartItems, { ...itemToMove, quantity: 1, size: "Medium", color: "Blue", material: "Various", seller: "Various" }]);
    setSavedItems(savedItems.filter(item => item.id !== id));
  };

  // Dynamic Calculations based on cart items
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const shipping = subtotal > 100 ? 0 : 10; // Free shipping over $100
  const total = subtotal + tax + shipping - discount;

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Left Section - Main Content */}
        <div className="cart-main">
          {/* 1️⃣ Cart Items List */}
          <div className="cart-items-section">
            <div className="cart-title-wrapper">
              <h1 className="cart-title">My Cart</h1>
              <span className="cart-item-count">({cartItems.length})</span>
            </div>
            
            {cartItems.map(item => (
              <CartItem 
                key={item.id}
                item={item}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemove}
                onSaveForLater={handleSaveForLater}
              />
            ))}

            {/* 2️⃣ Back to Home and Remove All Buttons */}
            <div className="cart-footer-buttons">
              <Link to="/" className="back-to-home-btn">
                ← Back to home
              </Link>
              <button 
                className="remove-all-btn"
                onClick={handleRemoveAll}
              >
                Remove all
              </button>
            </div>
          </div>

          {/* 5️⃣ Trust Badges Section - Moved here, right after My Cart */}
          <div className="trust-badges">
            <div className="trust-badge">
              <img src={SecurePaymentIcon} alt="Secure Payment" className="badge-image" />
              <div className="badge-text">
                <h4 style={{ color: "#1C1C1C" }}>Secure payment</h4>
                <p style={{ color: "#A9ACB0" }}>Have you ever finally just</p>
              </div>
            </div>
            <div className="trust-badge">
              <img src={CustomerSupportIcon} alt="Customer Support" className="badge-image" />
              <div className="badge-text">
                <h4 style={{ color: "#1C1C1C" }}>Customer support</h4>
                <p style={{ color: "#A9ACB0" }}>Have you ever finally just</p>
              </div>
            </div>
            <div className="trust-badge">
              <img src={FreeDeliveryIcon} alt="Free Delivery" className="badge-image" />
              <div className="badge-text">
                <h4 style={{ color: "#1C1C1C" }}>Free delivery</h4>
                <p style={{ color: "#A9ACB0" }}>Have you ever finally just</p>
              </div>
            </div>
          </div>

          {/* 4️⃣ Saved for Later Section */}
          {savedItems.length > 0 && (
            <div className="saved-items-section">
              <h2 className="saved-title">Saved for later</h2>
              <div className="saved-items-grid">
                {savedItems.map(item => (
                  <SavedItem 
                    key={item.id}
                    item={item}
                    onMoveToCart={handleMoveToCart}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Cart Banner */}
          <div className="cart-banner">
            <img src={CartBanner} alt="Cart Banner" />
          </div>
        </div>

        {/* 3️⃣ Order Summary Box (Right Side) */}
        <div className="cart-sidebar">
          <OrderSummary 
            subtotal={subtotal}
            discount={discount}
            tax={tax}
            shipping={shipping}
            total={total}
            couponCode={couponCode}
            setCouponCode={setCouponCode}
            itemCount={cartItems.length}
          />
        </div>
      </div>
    </div>
  );
};

// 🧩 Cart Item Component
const CartItem = ({ item, onQuantityChange, onRemove, onSaveForLater }) => {
  return (
    <div className="cart-item">
      <div className="item-image">
        <img src={item.image} alt={item.title} />
      </div>
      
      <div className="item-details">
        <div className="item-header">
          <h3 className="item-title" style={{ color: "#1C1C1C" }}>
            {item.title}
          </h3>
          <span className="item-price" style={{ color: "#1C1C1C" }}>
            ${item.price.toFixed(2)}
          </span>
        </div>
        
        <div className="item-specs">
          <p style={{ color: "#8B96A5" }}>
            Size: {item.size}, Color: {item.color}, Material: {item.material}
          </p>
          <p className="seller-info" style={{ color: "#8B96A5" }}>
            Seller: {item.seller}
          </p>
        </div>
        
        {/* Remove and Save buttons */}
        <div className="item-action-buttons">
          <button 
            className="item-remove-btn" 
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
          <button 
            className="item-save-btn"
            onClick={() => onSaveForLater(item.id)}
          >
            Save for later
          </button>
        </div>
        
        {/* Quantity selector */}
        <div className="item-quantity-wrapper">
          <select 
            value={item.quantity} 
            onChange={(e) => onQuantityChange(item.id, e.target.value)}
            className="item-quantity-select"
          >
            {[1,2,3,4,5,6,7,8,9,10].map(num => (
              <option key={num} value={num}>Qty: {num}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

// 🧩 Saved Item Component
const SavedItem = ({ item, onMoveToCart }) => {
  return (
    <div className="saved-item-card">
      <div className="saved-item-image-wrapper" style={{ backgroundColor: "#EEEEEE" }}>
        <img src={item.image} alt={item.title} className="saved-item-image" />
      </div>
      <div className="saved-item-price" style={{ color: "#1C1C1C" }}>
        ${item.price.toFixed(2)}
      </div>
      <div className="saved-item-title" style={{ color: "#606060" }}>
        {item.title}
      </div>
      <button 
        className="move-to-cart-btn"
        onClick={() => onMoveToCart(item.id)}
      >
        <FaShoppingCart className="btn-icon" /> Save for later
      </button>
    </div>
  );
};

// 🧩 Order Summary Component
const OrderSummary = ({ subtotal, discount, tax, shipping, total, couponCode, setCouponCode, itemCount }) => {
  return (
    <div className="order-summary">
      {/* Coupon Box */}
      <div className="coupon-box">
        <h3>Have a coupon?</h3>
        <div className="coupon-input-group">
          <input 
            type="text" 
            placeholder="Add coupon"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            className="coupon-input"
          />
          <button className="apply-btn">Apply</button>
        </div>
      </div>

      {/* Amount Box */}
      <div className="amount-box">
        <div className="summary-row">
          <span>Subtotal ({itemCount} items)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="summary-row discount">
          <span>Discount</span>
          <span style={{ color: "#FA3434" }}>-${discount.toFixed(2)}</span>
        </div>
        
        <div className="summary-row tax">
          <span>Tax</span>
          <span style={{ color: "#00B517" }}>+${tax.toFixed(2)}</span>
        </div>
        
        <div className="summary-row shipping">
          <span>Shipping</span>
          <span style={{ color: shipping === 0 ? "#00B517" : "#1C1C1C" }}>
            {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        
        <div className="summary-row total" style={{ color: "#1C1C1C" }}>
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <button className="checkout-btn" style={{ backgroundColor: "#00B517" }}>
        Checkout
      </button>

      {/* Payment Icons */}
      <div className="payment-icons">
        <img src={Icon7} alt="Payment" className="payment-icon" />
        <img src={PaymentIcon} alt="Payment" className="payment-icon" />
        <img src={PayPalIcon} alt="PayPal" className="payment-icon" />
        <img src={VisaIcon} alt="Visa" className="payment-icon" />
        <img src={ApplePayIcon} alt="Apple Pay" className="payment-icon" />
      </div>
    </div>
  );
};

export default Cart;