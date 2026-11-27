
import React, { useState } from "react";
import "./Checkout.css";

function Checkout({ cartItems, onBack, onOrderPlaced }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    payment: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => "LN" + Date.now());

  const totalPrice = cartItems.reduce(
    (total, course) => total + course.price,
    0
  );

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
        const newOrder = {
        orderId,
        student,
        courses: cartItems,
        totalPrice,
        orderDate: new Date().toLocaleDateString(),
    };

    onOrderPlaced(newOrder);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <section className="checkout-section">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, {student.name}!</p>
          <p>Your course order has been confirmed.</p>

          <div className="order-info">
            <p><strong>Order ID:</strong> {orderId}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Payment:</strong> {student.payment}</p>
            <p><strong>Total Amount:</strong> ₹{totalPrice}</p>
          </div>

          <button onClick={onBack} className="checkout-submit-btn">
            Back to Shopping Cart
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-section">
      <div className="checkout-container">
        <h2>Checkout</h2>
        <p>Complete your order and start learning!</p>

        <div className="checkout-content">
          <h3>Order Summary</h3>

          {cartItems.map((course) => (
            <div className="checkout-course" key={course.id}>
              <span>{course.title}</span>
              <strong>₹{course.price}</strong>
            </div>
          ))}

          <h3 className="checkout-total">
            Total: ₹{totalPrice}
          </h3>
        </div>

        <div className="student-details">
          <h3>Student Details</h3>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={student.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={student.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={student.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />

            <label>Billing Address</label>
            <textarea
              name="address"
              placeholder="Enter your address"
              value={student.address}
              onChange={handleChange}
              required
            />

            <label>Payment Method</label>

            <div className="payment-options">
              {["UPI", "Credit/Debit Card", "Cash on Delivery"].map(
                (method) => (
                  <label key={method}>
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={student.payment === method}
                      onChange={handleChange}
                      required
                    />
                    {method}
                  </label>
                )
              )}
            </div>

            <button type="submit" className="checkout-submit-btn">
              Place Order
            </button>

            <button
              type="button"
              className="back-cart-btn"
              onClick={onBack}
            >
              Back to Cart
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
