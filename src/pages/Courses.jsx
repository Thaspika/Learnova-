
import React from "react";
import { FaStar, FaClock, FaShoppingCart } from "react-icons/fa";
import "./Courses.css";

function Courses({ searchTerm, selectedCategory, cartItems, addToCart, onShowAllCourses }) {

    const courses = [
    // WEB DEVELOPMENT
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        category: "Web Development",
        instructor: "John Smith",
        rating: "4.8",
        duration: "42 Hours",
        price: 799,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
        id: 2,
        title: "React JS Complete Guide",
        category: "Web Development",
        instructor: "Alex Morgan",
        rating: "4.9",
        duration: "30 Hours",
        price: 899,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600"
    },
    {
        id: 3,
        title: "HTML CSS JavaScript for Beginners",
        category: "Web Development",
        instructor: "Daniel Roy",
        rating: "4.7",
        duration: "25 Hours",
        price: 599,
        oldPrice: 1499,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600"
    },

    // DATA SCIENCE
    {
        id: 4,
        title: "Data Science and Analytics",
        category: "Data Science",
        instructor: "David Wilson",
        rating: "4.8",
        duration: "35 Hours",
        price: 999,
        oldPrice: 2499,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600"
    },
    {
        id: 5,
        title: "Python for Data Analysis",
        category: "Data Science",
        instructor: "Sarah Johnson",
        rating: "4.9",
        duration: "28 Hours",
        price: 799,
        oldPrice: 1799,
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600"
    },
    {
        id: 6,
        title: "SQL for Data Analytics",
        category: "Data Science",
        instructor: "Robert James",
        rating: "4.7",
        duration: "20 Hours",
        price: 699,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600"
    },

    // ARTIFICIAL INTELLIGENCE
    {
        id: 7,
        title: "Machine Learning with Python",
        category: "Artificial Intelligence",
        instructor: "Jessica Taylor",
        rating: "4.9",
        duration: "38 Hours",
        price: 1199,
        oldPrice: 2999,
        image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600"
    },
    {
        id: 8,
        title: "Generative AI and ChatGPT",
        category: "Artificial Intelligence",
        instructor: "Michael Scott",
        rating: "4.8",
        duration: "18 Hours",
        price: 899,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600"
    },
    {
        id: 9,
        title: "Deep Learning Fundamentals",
        category: "Artificial Intelligence",
        instructor: "Emma Wilson",
        rating: "4.7",
        duration: "32 Hours",
        price: 1099,
        oldPrice: 2499,
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600"
    },

    // UI/UX DESIGN
    {
        id: 10,
        title: "UI/UX Design Masterclass",
        category: "UI/UX Design",
        instructor: "Emily Brown",
        rating: "4.8",
        duration: "20 Hours",
        price: 699,
        oldPrice: 1799,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600"
    },
    {
        id: 11,
        title: "Figma for UI Designers",
        category: "UI/UX Design",
        instructor: "Olivia Martin",
        rating: "4.9",
        duration: "16 Hours",
        price: 599,
        oldPrice: 1499,
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600"
    },
    {
        id: 12,
        title: "User Experience Research",
        category: "UI/UX Design",
        instructor: "Sophia Miller",
        rating: "4.7",
        duration: "22 Hours",
        price: 799,
        oldPrice: 1899,
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600"
    },

    // DIGITAL MARKETING
    {
        id: 13,
        title: "Digital Marketing Complete Course",
        category: "Digital Marketing",
        instructor: "Michael Lee",
        rating: "4.6",
        duration: "25 Hours",
        price: 499,
        oldPrice: 1299,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600"
    },
    {
        id: 14,
        title: "Social Media Marketing",
        category: "Digital Marketing",
        instructor: "Daniel Smith",
        rating: "4.8",
        duration: "15 Hours",
        price: 599,
        oldPrice: 1399,
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600"
    },
    {
        id: 15,
        title: "SEO and Content Marketing",
        category: "Digital Marketing",
        instructor: "Rachel Green",
        rating: "4.7",
        duration: "19 Hours",
        price: 699,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600"
    },

    // BUSINESS & FINANCE
    {
        id: 16,
        title: "Business Management Fundamentals",
        category: "Business & Finance",
        instructor: "James Anderson",
        rating: "4.8",
        duration: "24 Hours",
        price: 899,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600"
    },
    {
        id: 17,
        title: "Financial Accounting for Beginners",
        category: "Business & Finance",
        instructor: "William Thomas",
        rating: "4.7",
        duration: "21 Hours",
        price: 699,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600"
    },
    {
        id: 18,
        title: "Entrepreneurship and Startups",
        category: "Business & Finance",
        instructor: "Daniel Cooper",
        rating: "4.9",
        duration: "26 Hours",
        price: 999,
        oldPrice: 2299,
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600"
    }
    ];

  const filteredCourses = courses.filter((course) => {

    const matchesSearch = course.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
        selectedCategory === "All" ||
        course.category === selectedCategory;

    return matchesSearch && matchesCategory;

    });

  return (
    <section className="courses-section" id="courses">

      <div className="section-heading">
        <div className="all-courses-button">
          <button
            className="all-courses-btn"
            onClick={onShowAllCourses}
          >
            All Courses
          </button>
        </div>

        <span>Our Courses</span>
        <h2>Explore Our Featured Courses</h2>
        <p>
          Learn from industry experts and upgrade your skills
          with our popular online courses.
        </p>
      </div>

      <div className="courses-grid">

        {filteredCourses.map((course) => (

          <div className="course-card" key={course.id}>

            <div className="course-image">
              <img src={course.image} alt={course.title} />
            </div>

            <div className="course-content">

              <h3>{course.title}</h3>

              <p className="instructor">
                By {course.instructor}
              </p>

              <div className="course-info">
                <span className="rating">
                  <FaStar /> {course.rating}
                </span>

                <span>
                  <FaClock /> {course.duration}
                </span>
              </div>

              <div className="course-price">
                <strong>₹{course.price}</strong>
                <del>₹{course.oldPrice}</del>
              </div>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(course)}
                disabled={cartItems.some((item) => item.id === course.id)}
              >
                <FaShoppingCart />
                {cartItems.some((item) => item.id === course.id)
                    ? "Added to Cart"
                    : "Add to Cart"}
              </button>

            </div>

          </div>

        ))}

      </div>

      {filteredCourses.length === 0 && (
        <p className="no-courses">
            No courses found. Try another search!
        </p>
      )}

    </section>
  );
}

export default Courses;
