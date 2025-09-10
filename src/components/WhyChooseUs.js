import React from "react";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  return (
    <section className="why-choose-us py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Side - Image with Play Button */}
          <div className="col-md-6 position-relative mb-4 mb-md-0">
            <img
              src="https://storage.googleapis.com/a1aa/image/d7c6a34c-0ff6-431a-e978-8f0ab42ef6c1.jpg"
              alt="Office workspace with people"
              className="img-fluid rounded"
            />
            <button aria-label="Play video" className="btn-play">
              <i className="fas fa-play"></i>
            </button>
          </div>

          {/* Right Side - Accordion */}
          <div className="col-md-6">
            <h2 className="mb-4 fw-light">Why choose us</h2>
            <div className="accordion" id="accordionExample">
              
              {/* Item 1 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button
                    className="accordion-button"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    <span className="me-2 text-warning fw-bold">01</span> Less Price
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                  aria-labelledby="headingOne"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    We are customer oriented so we always look towards best fit price
                    for their journey. We charge less amount which is reasonable for customers.
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    <span className="me-2 text-warning fw-bold">02</span> Clean & neat Cars
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingTwo"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    All our cars are regularly cleaned, sanitized, and well-maintained 
                    to ensure a safe and hygienic travel experience.
                  </div>
                </div>
              </div>

              {/* Item 3 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                    aria-expanded="false"
                    aria-controls="collapseThree"
                  >
                    <span className="me-2 text-warning fw-bold">03</span> Well trained drivers
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingThree"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Our drivers are experienced, polite, and trained for safe 
                    long-distance and city travel.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
