import React from "react";
import "./Testimonials.css"; // for custom background + dots

function Testimonials() {
  return (
    <section className="testimonials-section text-white py-5">
      <div className="container text-center">
        {/* Title */}
        <h1 className="fw-bold mb-5">TESTIMONIALS</h1>

        {/* Customer Image */}
        <img
          src="https://storage.googleapis.com/a1aa/image/6234f30f-a2aa-48ba-7af1-3178fb41e999.jpg"
          alt="Customer testimonial portrait"
          className="rounded-circle mb-3"
          style={{ width: "150px", height: "150px", objectFit: "cover" }}
        />

        {/* Name */}
        <h4 className="fw-semibold mb-3">Gayatri Yaul</h4>

        {/* Review */}
        <p className="mx-auto" style={{ maxWidth: "700px", fontSize: "1.1rem" }}>
          The driver and vehicle were good. Driver Irshad was very accommodative
          and drove well. His vehicle was also in very good condition. Good
          service with reliable security terms.
        </p>

        {/* Dots Navigation */}
        <div className="mt-4 d-flex justify-content-center gap-2">
          <span className="dot active"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
