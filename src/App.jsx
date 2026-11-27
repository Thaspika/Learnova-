
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = decodeURIComponent(location.hash.substring(1));

      const scrollToSection = () => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      };

      requestAnimationFrame(scrollToSection);
    }
  }, [location.pathname, location.hash]);

  return null;
}

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orders, setOrders] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const addToCart = (course) => {
    setCartItems((previousItems) => {
      const alreadyAdded = previousItems.some(
        (item) => item.id === course.id
      );

      if (alreadyAdded) {
        return previousItems;
      }

      return [...previousItems, course];
    });
  };

  const removeFromCart = (courseId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== courseId)
    );
  };

  const handleOrderPlaced = (newOrder) => {
    setOrders((previousOrders) => [
      ...previousOrders,
      newOrder,
    ]);

    setEnrolledCourses((previousCourses) => {
      const newCourses = newOrder.courses.filter(
        (course) =>
          !previousCourses.some(
            (item) => item.id === course.id
          )
      );

      return [...previousCourses, ...newCourses];
    });

    setCartItems([]);
  };

  return (
    <BrowserRouter basename="/Learnova-">
      <ScrollToHash />

      <Navbar cartItems={cartItems} isLoggedIn={isLoggedIn} />
      <Routes>
        <Route
          path="/login"
          element={<Login onLogin={() => setIsLoggedIn(true)} />}
        />
        <Route
          path="/signup"
          element={<Signup onSignup={() => setIsLoggedIn(true)} />}
        />
        <Route
          path="/"
          element={
            <main>
        {showCheckout ? (
          <Checkout
            cartItems={cartItems}
            onBack={() => setShowCheckout(false)}
            onOrderPlaced={handleOrderPlaced}
          />
        ) : (
          <>

        <Home
          cartItems={cartItems}
          addToCart={addToCart}
        />

        <section id="cart" className="cart-section">
          <div className="route-page">
            <h2>My Shopping Cart</h2>

            {cartItems.length === 0 ? (
              <p className="empty-learning">
                Your cart is empty. Explore our courses and add your favourites!
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((course) => (
                    <div className="cart-item" key={course.id}>
                      <img src={course.image} alt={course.title} />

                      <div className="cart-item-details">
                        <h3>{course.title}</h3>
                        <p>By {course.instructor}</p>
                        <strong>₹{course.price}</strong>
                      </div>

                      <button
                        onClick={() => removeFromCart(course.id)}
                        className="remove-cart-btn"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <h3 className="cart-total">
                  Total: ₹
                  {cartItems.reduce((total, course) => total + course.price, 0)}
                </h3>

                <button
                  className="back-cart-btn"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceed to Checkout
                </button>

              </>
            )}
          </div>
        </section>

        {/* My Learning Section */}
        <section id="my-learning" className="my-learning-section">
          <div className="route-page">
            <h2>My Learning</h2>

            {enrolledCourses.length === 0 ? (
              <p className="empty-learning">
                You haven't enrolled in any courses yet.
                Purchase a course to start learning!
              </p>
            ) : (
              <div className="enrolled-courses">
                {enrolledCourses.map((course) => (
                  <div className="enrolled-course-card" key={course.id}>
                    <img src={course.image} alt={course.title} />

                    <div className="enrolled-course-details">
                      <h3>{course.title}</h3>
                      <p>Instructor: {course.instructor}</p>
                      <span className="enrolled-status">
                        Enrolled
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="my-orders" className="my-learning-section">
          <div className="route-page">
            <h2>My Orders</h2>

            {orders.length === 0 ? (
              <p className="empty-learning">
                You haven't placed any orders yet.
                Explore our courses and start learning today!
              </p>
            ) : (
              <div className="my-orders-list">
                {orders.map((order) => (
                  <div className="my-order-card" key={order.orderId}>
                    <h3>Order ID: {order.orderId}</h3>
                    <p><strong>Date:</strong> {order.orderDate}</p>
                    <p><strong>Student:</strong> {order.student.name}</p>
                    <p><strong>Email:</strong> {order.student.email}</p>

                    <h4>Courses:</h4>

                    {order.courses.map((course) => (
                      <div className="my-order-course" key={course.id}>
                        <span>{course.title}</span>
                        <strong>₹{course.price}</strong>
                      </div>
                    ))}

                    <h3 className="my-order-total">
                      Total: ₹{order.totalPrice}
                    </h3>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </>
    )}
          </main>
    }
  />
</Routes>

<Footer />
    </BrowserRouter>
  );
}

export default App;
