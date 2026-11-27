
import React from "react";
import { Link } from "react-router-dom";
import { FaGraduationCap, FaSearch, FaShoppingCart, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ cartItems, isLoggedIn }) {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <FaGraduationCap />
        <span>Learnova</span>
      </Link>

      <div className="nav-links">
        <Link to="/#home">Home</Link>
        <Link to="/#courses">Explore Courses</Link>
        <Link to="/#categories">Categories</Link>
        <Link to="/#my-learning">My Learning</Link>
        <Link to="/#my-orders">My Orders</Link>
      </div>

      <div className="nav-actions">
        <button
          className="search-icon"
          onClick={() => {
            const searchInput = document.querySelector(".hero-search input");

            searchInput?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });

            searchInput?.focus();
          }}
        >
          <FaSearch />
        </button>

        <Link to="/#cart" className="cart-icon">
          <FaShoppingCart />
          <span className="cart-count">{cartItems.length}</span>
        </Link>

        {isLoggedIn ? (
          <Link to="/" className="login-btn" title="Logged In">
            <FaUserCircle size={22} />
          </Link>
        ) : (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        )}

        {!isLoggedIn && (
          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>
        )}
      </div>

    </nav>
  );
}

export default Navbar;
