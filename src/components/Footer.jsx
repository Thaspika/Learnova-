
import React from "react";
import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-column footer-about">

          <Link to="/" className="footer-logo">
            <FaGraduationCap />
            Learnova
          </Link>

          <p>
            Empowering learners with quality online education.
            Discover new skills, explore your interests and
            build a successful future with Learnova.
          </p>

          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/courses">Explore Courses</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/my-learning">My Learning</Link>

        </div>

        {/* Categories */}
        <div className="footer-column">

          <h3>Popular Categories</h3>

          <a href="#courses">Web Development</a>
          <a href="#courses">Data Science</a>
          <a href="#courses">Artificial Intelligence</a>
          <a href="#courses">UI/UX Design</a>

        </div>

        {/* Contact */}
        <div className="footer-column">

          <h3>Contact Us</h3>

          <p><FaEnvelope /> support@learnova.com</p>
          <p><FaPhone /> +91 98765 43210</p>
          <p><FaMapMarkerAlt /> India</p>

        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © Learnova. All Rights Reserved.
        </p>
        <p>Learn Today, Lead Tomorrow.</p>
      </div>

    </footer>
  );
}

export default Footer;
