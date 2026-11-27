
import React from "react";
import {
  FaCode,
  FaChartBar,
  FaBrain,
  FaPalette,
  FaBullhorn,
  FaBriefcase
} from "react-icons/fa";

import "./Categories.css";

function Categories({ onSelectCategory }) {

  const categories = [
    {
      name: "Web Development",
      courses: "3 Courses",
      icon: <FaCode />,
      color: "#e9ddff"
    },
    {
      name: "Data Science",
      courses: "3 Courses",
      icon: <FaChartBar />,
      color: "#d9f0ff"
    },
    {
      name: "Artificial Intelligence",
      courses: "3 Courses",
      icon: <FaBrain />,
      color: "#ffe2e8"
    },
    {
      name: "UI/UX Design",
      courses: "3 Courses",
      icon: <FaPalette />,
      color: "#fff0d5"
    },
    {
      name: "Digital Marketing",
      courses: "3 Courses",
      icon: <FaBullhorn />,
      color: "#dff8e8"
    },
    {
      name: "Business & Finance",
      courses: "3 Courses",
      icon: <FaBriefcase />,
      color: "#e3e7ff"
    }
  ];

  return (
    <section className="categories-section" id="categories">

      <div className="section-heading">
        <span>Explore Categories</span>
        <h2>Browse By Popular Categories</h2>
        <p>
          Discover the right learning path and develop
          the skills you need for your future.
        </p>
      </div>

      <div className="categories-grid">

        {categories.map((category, index) => (

          <div
            className="category-card"
            key={index}
            onClick={() => onSelectCategory(category.name)}
          >

            <div
              className="category-icon"
              style={{ backgroundColor: category.color }}
            >
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.courses}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Categories;
