
import React, { useState } from "react";
import { FaSearch, FaArrowRight } from "react-icons/fa";
import "./Home.css";
import Categories from "./Categories";
import Courses from "./Courses";
import WhyChooseUs from "./WhyChooseUs";

function Home({ cartItems, addToCart }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);

    document.getElementById("courses")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleShowAllCourses = () => {
    setSelectedCategory("All");
    setSearchTerm("");

    document.getElementById("courses")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      return;
    }

    document.getElementById("courses")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            Learn Today, Lead Tomorrow
          </span>

          <h1>
            Unlock Your Potential With
            <span> Online Learning</span>
          </h1>

          <p>
            Discover thousands of online courses from expert instructors.
            Learn new skills, improve your knowledge, and build your future
            with Learnova.
          </p>

          <div className="hero-search">
            <FaSearch />

            <input
              type="text"
              placeholder="What do you want to learn today?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />

            <button onClick={handleSearch}>
              Search
            </button>
          </div>

          <button
            className="explore-btn"
            onClick={() =>
              document.getElementById("courses")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Courses <FaArrowRight />
          </button>

          <div className="hero-stats">
            <div>
              <h3>10K+</h3>
              <span>Students</span>
            </div>

            <div>
              <h3>15+</h3>
              <span>Courses</span>
            </div>

            <div>
              <h3>50+</h3>
              <span>Expert Instructors</span>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt="Students learning together"
          />
        </div>

            </section>

      <Categories
        onSelectCategory={handleSelectCategory}
      />
      <Courses
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        cartItems={cartItems}
        addToCart={addToCart}
        onShowAllCourses={handleShowAllCourses}
      />
      <WhyChooseUs />

    </div>
  );
}

export default Home;
