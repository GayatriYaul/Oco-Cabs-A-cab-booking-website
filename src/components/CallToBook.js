import React from "react";
import "./CallToBook.css";
import buildingImg from "../images/building.png";

function CallToBook() {
  return (
    <section className="book-cab-section">
      <img src={buildingImg} alt="Building" className="background-image" />
      <div className="overlay" />
      <div className="content">
        <h2>Book Your Cab</h2>
        <p>Choose your ride and destination</p>
        <button className="book-btn">Book Now</button>
      </div>
    </section>
  );
}

export default CallToBook;
