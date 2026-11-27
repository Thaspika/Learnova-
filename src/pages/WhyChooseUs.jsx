
import React from "react";
import {
  FaChalkboardTeacher,
  FaClock,
  FaInfinity,
  FaCertificate
} from "react-icons/fa";

import "./WhyChooseUs.css";

function WhyChooseUs() {

  const benefits = [
    {
      icon: <FaChalkboardTeacher />,
      title: "Expert Instructors",
      description:
        "Learn from experienced professionals and industry experts."
    },
    {
      icon: <FaClock />,
      title: "Learn at Your Own Pace",
      description:
        "Access your courses anytime and learn according to your schedule."
    },
    {
      icon: <FaInfinity />,
      title: "Lifetime Access",
      description:
        "Enjoy unlimited access to your purchased courses."
    },
    {
      icon: <FaCertificate />,
      title: "Course Certificates",
      description:
        "Earn certificates after successfully completing your courses."
    }
  ];

  return (
    <section className="why-section">

      <div className="section-heading">
        <span>Why Learnova?</span>
        <h2>Why Choose Our Learning Platform?</h2>
        <p>
          Everything you need to achieve your learning goals
          in one place.
        </p>
      </div>

      <div className="benefits-grid">

        {benefits.map((benefit, index) => (

          <div className="benefit-card" key={index}>

            <div className="benefit-icon">
              {benefit.icon}
            </div>

            <h3>{benefit.title}</h3>

            <p>{benefit.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;
