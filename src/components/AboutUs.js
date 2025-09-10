import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  return (
    <section className="about-us-section">
      <div className="about-us-container">
        <h2 className="about-title">ABOUT US</h2>
        <p className="about-text">
          We are India's leader for taxi travels provider. We promise you safe,
          reliable and cost-effective inter-city taxis all over Maharashtra and
          India. Our mission is to simplify outstation travel for all Indians
          and we welcome your suggestions for improvement always. OcoCabs'
          vision is to enable easier, safer and reliable outstation travel
          across the country...
        </p>
        
        {/* Use Link to navigate */}
        <Link to="/about">
          <button className="read-more-btn">Read More</button>
        </Link>
      </div>
    </section>
  );
}

export default AboutUs;
