import React from "react";
import "./Home.css";
import { 
  FaAngleDown, FaSearch, FaBoxOpen, 
  FaShip, FaClipboardCheck 
} from "react-icons/fa";

// Import images
import WatchImg from "../assets/watch.png";
import LaptopImg from "../assets/laptop.png";
import Image28 from "../assets/image 28.png";
import HeadphoneImg from "../assets/headphone.png";
import MobileImg from "../assets/mobile.png";
import BannerImg from "../assets/Banner-board-800x420 2.png";
import LeftAsideImg from "../assets/Image/backgrounds/Group 969.png";
import ChairImg from "../assets/chair.png";
import LampImg from "../assets/lamp.png";
import DishesImg from "../assets/dishes.png";
import PotImg from "../assets/pot.png";
import JuicerImg from "../assets/juicer.png";
import MixerImg from "../assets/mixer.png";
import HomeApplianceImg from "../assets/homeapplience.png";
import FlowerPotImg from "../assets/image 89.png";
import FourthSectionBg from "../assets/image 98.png";
import CameraImg from "../assets/Image/tech/6.png";
import ElectricKettleImg from "../assets/Layout/alibaba/Image/tech/image 86.png";
import GamingSetImg from "../assets/Layout/alibaba/Image/tech/image 85.png";
import LaptopsPcImg from "../assets/laptop.png";
import TabletImg from "../assets/Image/tech/image 32.png";
import SmartPhoneImg from "../assets/Image/tech/image 33.png";
import SupplierBgImg from "../assets/Image/backgrounds/Group 982.png";

// Recommended items
import ClothBitmap1 from "../assets/Layout/alibaba/Image/cloth/Bitmap.png";
import ClothBitmap2 from "../assets/Layout/alibaba/Image/cloth/2 1.png";
import ClothImage30 from "../assets/Layout/alibaba/Image/cloth/image 30.png";
import ClothImage24 from "../assets/Layout/alibaba/Image/cloth/image 24.png";
import ClothImage26 from "../assets/Layout/alibaba/Image/cloth/image 26.png";
import ClothBitmap3 from "../assets/Layout/alibaba/Image/cloth/Bitmap (2).png";
import TechImage86 from "../assets/Image/tech/image 86.png";
import TechImage85 from "../assets/Layout/alibaba/Image/tech/image 85.png";
import PotImg2 from "../assets/pot.png";
import HeadphoneImg2 from "../assets/headphone.png";

// Extra Services
import MaskGroup1 from "../assets/Image/backgrounds/Mask group.png";
import MaskGroup2 from "../assets/Image/backgrounds/Mask group (1).png";
import Image106 from "../assets/Image/backgrounds/image 106.png";
import Image107 from "../assets/Image/backgrounds/image 107.png";

// Flags
import AEFlag from "../assets/Layout1/Image/flags/AE@2x.png";
import AustraliaFlag from "../assets/Layout1/Image/flags/icon.png";
import USFlag from "../assets/Layout1/Image/flags/US@2x.png";
import RUFlag from "../assets/Layout1/Image/flags/RU@2x.png";
import DKFlag from "../assets/Layout1/Image/flags/DK@2x.png";
import FRFlag from "../assets/Layout1/Image/flags/FR@2x.png";
import CNFlag from "../assets/Layout1/Image/flags/CN@2x.png";

// IMPORT AVATAR IMAGE
import AvatarImg from "../assets/Avatar.png";

const Home = () => {
  return (
    <div className="home-page">
      <div className="container">
        {/* First White Box */}
        <div className="white-box-container first-box">
          {/* Left Side - Categories */}
          <div className="categories-section">
            <ul className="categories-list">
              <li>Automobiles</li>
              <li>Clothes and Wear</li>
              <li>Home Interiors</li>
              <li>Computer and Tech</li>
              <li>Tools, Equipments</li>
              <li>Sports and Outdoor</li>
              <li>Animal and Pets</li>
              <li>Machinery Tools</li>
              <li>More category</li>
            </ul>
          </div>

          {/* Right Side Content */}
          <div className="right-content">
            {/* Banner with Background Image */}
            <div className="banner-section" style={{ backgroundImage: `url(${BannerImg})` }}>
              <div className="banner-overlay">
                <h2 className="banner-title">Latest trending electronic items</h2>
                <button className="learn-more-btn">Learn More</button>
              </div>
            </div>

            {/* Three Side Boxes */}
            <div className="side-boxes">
              {/* Blue Box - User Welcome with Avatar Image */}
              <div className="box blue-box">
                <div className="contact-logo">
                  <img src={AvatarImg} alt="User Avatar" />
                </div>
                <h3 className="box-title">Hi User, Let's get started</h3>
                <div className="button-group">
                  <button className="btn btn-join">Join now</button>
                  <button className="btn btn-login">Login</button>
                </div>
              </div>

              {/* Orange Box - Special Offer - White Text */}
              <div className="box orange-box">
                <p className="offer-text">
                  Get US $10 OFF with a new supplier
                </p>
              </div>

              {/* Teal Box - Quote Section - White Text */}
              <div className="box teal-box">
                <p className="quote-text">
                  Send quotes with supplier preferences
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Second White Box - Deals & Offers */}
        <div className="white-box-container second-box">
          {/* Left Section - Timer Boxes */}
          <div className="deals-left">
            <h2 className="deals-title">Deals and offers</h2>
            <p className="deals-subtitle">Hygiene equipments</p>
            
            {/* 4 Gray Timer Boxes with white text */}
            <div className="timer-boxes-container">
              <div className="timer-box">
                <span className="timer-number">04</span>
                <span className="timer-label">Days</span>
              </div>
              <div className="timer-box">
                <span className="timer-number">13</span>
                <span className="timer-label">Hours</span>
              </div>
              <div className="timer-box">
                <span className="timer-number">34</span>
                <span className="timer-label">Min</span>
              </div>
              <div className="timer-box">
                <span className="timer-number">56</span>
                <span className="timer-label">Sec</span>
              </div>
            </div>
          </div>

          {/* Right Section - 5 Product Boxes */}
          <div className="deals-right">
            {/* Box 1 - Smartwatches */}
            <div className="deal-product-box">
              <div className="product-image">
                <img src={WatchImg} alt="Smartwatch" />
              </div>
              <h4 className="product-name">Smartwatches</h4>
              <p className="product-discount">-25%</p>
            </div>

            {/* Box 2 - Laptops */}
            <div className="deal-product-box">
              <div className="product-image">
                <img src={LaptopImg} alt="Laptop" />
              </div>
              <h4 className="product-name">Laptops</h4>
              <p className="product-discount">-15%</p>
            </div>

            {/* Box 3 - Image 28 */}
            <div className="deal-product-box">
              <div className="product-image">
                <img src={Image28} alt="Product" />
              </div>
              <h4 className="product-name">Tablets</h4>
              <p className="product-discount">-30%</p>
            </div>

            {/* Box 4 - Headphones */}
            <div className="deal-product-box">
              <div className="product-image">
                <img src={HeadphoneImg} alt="Headphones" />
              </div>
              <h4 className="product-name">Headphones</h4>
              <p className="product-discount">-20%</p>
            </div>

            {/* Box 5 - Mobile */}
            <div className="deal-product-box">
              <div className="product-image">
                <img src={MobileImg} alt="Mobile" />
              </div>
              <h4 className="product-name">Smartphones</h4>
              <p className="product-discount">-40%</p>
            </div>
          </div>
        </div>

        {/* Third White Box - Home & Outdoor Section */}
        <div className="white-box-container third-box">
          {/* Left Aside Image - Full - No Shadow */}
          <div className="left-aside full-image">
            <img src={LeftAsideImg} alt="Home and outdoor" />
            <div className="aside-overlay left-aligned">
              <h3 className="aside-title">Home and outdoor</h3>
              <button className="source-btn">Source now</button>
            </div>
          </div>

          {/* Right Content - 2 Rows of Products */}
          <div className="products-grid-right">
            {/* First Row */}
            <div className="products-row">
              {/* Box 1 - Soft Chairs */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={ChairImg} alt="Soft chairs" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Soft chairs</h4>
                  <p className="product-item-price">from USD 29</p>
                </div>
              </div>

              {/* Box 2 - Lamp */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={LampImg} alt="Lamp" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Lamp</h4>
                  <p className="product-item-price">from USD 19</p>
                </div>
              </div>

              {/* Box 3 - Kitchen dishes */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={DishesImg} alt="Kitchen dishes" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Kitchen dishes</h4>
                  <p className="product-item-price">from USD 19</p>
                </div>
              </div>

              {/* Box 4 - Pot */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={PotImg} alt="Pot" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Pot</h4>
                  <p className="product-item-price">from USD 19</p>
                </div>
              </div>
            </div>

            {/* Second Row */}
            <div className="products-row">
              {/* Box 1 - Kitchen mixer */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={JuicerImg} alt="Kitchen mixer" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Kitchen mixer</h4>
                  <p className="product-item-price">from USD 100</p>
                </div>
              </div>

              {/* Box 2 - Coffee maker */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={MixerImg} alt="Coffee maker" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Coffee maker</h4>
                  <p className="product-item-price">from USD 39</p>
                </div>
              </div>

              {/* Box 3 - Home appliance */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={HomeApplianceImg} alt="Home appliance" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Home appliance</h4>
                  <p className="product-item-price">from USD 19</p>
                </div>
              </div>

              {/* Box 4 - Flower pot */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={FlowerPotImg} alt="Flower pot" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Flower pot</h4>
                  <p className="product-item-price">from USD 10</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fourth White Box - Consumer Electronics Section */}
        <div className="white-box-container fourth-box">
          {/* Left Aside Image - Full - No Shadow */}
          <div className="left-aside full-image">
            <img src={FourthSectionBg} alt="Consumer electronics" />
            <div className="aside-overlay left-aligned">
              <h3 className="aside-title">Consumer electronics and gadgets</h3>
              <button className="source-btn">Source now</button>
            </div>
          </div>

          {/* Right Content - 2 Rows of Products */}
          <div className="products-grid-right">
            {/* First Row */}
            <div className="products-row">
              {/* Box 1 - Smart Watch */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={WatchImg} alt="Smart watch" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Smart watch</h4>
                  <p className="product-item-price">from USD 19</p>
                </div>
              </div>

              {/* Box 2 - Cameras */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={CameraImg} alt="Cameras" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Cameras</h4>
                  <p className="product-item-price">from USD 89</p>
                </div>
              </div>

              {/* Box 3 - Headphones */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={ElectricKettleImg} alt="Headphones" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Headphones</h4>
                  <p className="product-item-price">from USD 49</p>
                </div>
              </div>

              {/* Box 4 - Electric Kettle */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={GamingSetImg} alt="Electric kettle" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Electric kettle</h4>
                  <p className="product-item-price">from USD 29</p>
                </div>
              </div>
            </div>

            {/* Second Row */}
            <div className="products-row">
              {/* Box 1 - Gaming Set */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={HeadphoneImg} alt="Gaming set" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Gaming set</h4>
                  <p className="product-item-price">from USD 199</p>
                </div>
              </div>

              {/* Box 2 - Laptops & PC */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={LaptopsPcImg} alt="Laptops & PC" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Laptops & PC</h4>
                  <p className="product-item-price">from USD 399</p>
                </div>
              </div>

              {/* Box 3 - Tablet */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={TabletImg} alt="Tablet" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Tablet</h4>
                  <p className="product-item-price">from USD 199</p>
                </div>
              </div>

              {/* Box 4 - Smart Phones */}
              <div className="product-item">
                <div className="product-item-image">
                  <img src={SmartPhoneImg} alt="Smart phones" />
                </div>
                <div className="product-item-info">
                  <h4 className="product-item-title">Smart phones</h4>
                  <p className="product-item-price">from USD 299</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fifth Section - Supplier Form */}
        <div className="supplier-section" style={{ backgroundImage: `url(${SupplierBgImg})` }}>
          <div className="supplier-content">
            <div className="supplier-left">
              <h2 className="supplier-title">An easy way to send requests to all suppliers</h2>
              <p className="supplier-subtitle">Get quotes from multiple suppliers in minutes</p>
              <p className="supplier-description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.</p>
            </div>
            
            <div className="supplier-form-container">
              <h3 className="form-title">Send quotes to suppliers</h3>
              
              <div className="form-group">
                <label>What item you need?</label>
                <input type="text" placeholder="e.g. Laptop, Headphones, etc." />
              </div>
              
              <div className="form-group">
                <label>Type more details</label>
                <textarea rows="2" placeholder="Describe your requirements..."></textarea>
              </div>
              
              <div className="form-row">
                <div className="form-group quantity-group">
                  <label>Quantity</label>
                  <input type="number" placeholder="1" />
                </div>
                <div className="form-group unit-group">
                  <label>Unit</label>
                  <div className="select-wrapper">
                    <select>
                      <option>Pcs</option>
                      <option>Box</option>
                      <option>Set</option>
                      <option>Kg</option>
                    </select>
                    <FaAngleDown className="select-icon" />
                  </div>
                </div>
              </div>
              
              <button className="send-inquiry-btn">Send inquiry</button>
            </div>
          </div>
        </div>

        {/* Sixth Section - Recommended Items */}
        <div className="recommended-section">
          <h2 className="recommended-title">Recommended items</h2>
          <div className="recommended-grid">
            {/* Row 1 - 5 items */}
            <div className="recommended-row">
              {/* Item 1 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={ClothBitmap1} alt="T-shirt" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$10.30</p>
                  <p className="recommended-name">T-shirt with multiple colours for men</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={ClothBitmap2} alt="Brown winter coat" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$10.30</p>
                  <p className="recommended-name">Brown winter coat medium size</p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={ClothImage30} alt="Blue mans coat" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$12.50</p>
                  <p className="recommended-name">Blue mans coat</p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={ClothImage24} alt="Blue wallet" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$34.00</p>
                  <p className="recommended-name">Blue wallet for men leather material</p>
                </div>
              </div>

              {/* Item 5 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={ClothImage26} alt="Jeans bag" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$99.00</p>
                  <p className="recommended-name">Jeans bag for travel for men</p>
                </div>
              </div>
            </div>

            {/* Row 2 - 5 items */}
            <div className="recommended-row">
              {/* Item 6 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={ClothBitmap3} alt="Jeans shorts" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$9.99</p>
                  <p className="recommended-name">Jeans shorts for men blue color</p>
                </div>
              </div>

              {/* Item 7 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={TechImage86} alt="Headset" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$8.99</p>
                  <p className="recommended-name">Headset for gaming with mic</p>
                </div>
              </div>

              {/* Item 8 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={PotImg2} alt="Pot" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$10.30</p>
                  <p className="recommended-name">Pot</p>
                </div>
              </div>

              {/* Item 9 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={TechImage85} alt="Kettle" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$80.95</p>
                  <p className="recommended-name">Kettle</p>
                </div>
              </div>

              {/* Item 10 */}
              <div className="recommended-item">
                <div className="recommended-image">
                  <img src={HeadphoneImg2} alt="Headphones" />
                </div>
                <div className="recommended-info">
                  <p className="recommended-price">$15.99</p>
                  <p className="recommended-name">Wireless headphones</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Seventh Section - Extra Services */}
        <div className="extra-services-section">
          <div className="services-grid-container">
            {/* Service 1 */}
            <div className="service-card">
              <div className="service-image">
                <img src={MaskGroup1} alt="Source from industry hubs" />
              </div>
              <div className="service-card-content">
                <p className="service-description">Source from industry hubs</p>
                <div className="service-icon-circle">
                  <FaSearch className="service-card-icon" />
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="service-card">
              <div className="service-image">
                <img src={MaskGroup2} alt="Customized your products" />
              </div>
              <div className="service-card-content">
                <p className="service-description">Customized your products</p>
                <div className="service-icon-circle">
                  <FaBoxOpen className="service-card-icon" />
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="service-card">
              <div className="service-image">
                <img src={Image106} alt="Fast, reliable shipping" />
              </div>
              <div className="service-card-content">
                <p className="service-description">Fast, reliable shipping by ocean or air</p>
                <div className="service-icon-circle">
                  <FaShip className="service-card-icon" />
                </div>
              </div>
            </div>

            {/* Service 4 */}
            <div className="service-card">
              <div className="service-image">
                <img src={Image107} alt="Product monitoring" />
              </div>
              <div className="service-card-content">
                <p className="service-description">Product monitoring and inspection</p>
                <div className="service-icon-circle">
                  <FaClipboardCheck className="service-card-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Eighth Section - Suppliers by Region */}
        <div className="suppliers-region-section">
          <div className="region-header">
            <h2 className="region-title">Suppliers by region</h2>
          </div>
          <div className="flags-container">
            {/* Row 1 */}
            <div className="flags-row">
              <div className="flag-card">
                <img src={AEFlag} alt="UAE" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">United Arab Emirates</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>

              <div className="flag-card">
                <img src={AustraliaFlag} alt="Australia" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">Australia</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>

              <div className="flag-card">
                <img src={USFlag} alt="USA" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">United States</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>

              <div className="flag-card">
                <img src={RUFlag} alt="Russia" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">Russia</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flags-row">
              <div className="flag-card">
                <img src={DKFlag} alt="Denmark" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">Denmark</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>

              <div className="flag-card">
                <img src={FRFlag} alt="France" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">France</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>

              <div className="flag-card">
                <img src={AEFlag} alt="UAE" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">الإمارات العربية المتحدة</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>

              <div className="flag-card">
                <img src={CNFlag} alt="China" className="flag-img" />
                <div className="flag-info">
                  <span className="country-name">China</span>
                  <span className="shop-name">shopname.ae</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;