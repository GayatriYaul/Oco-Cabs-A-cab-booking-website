import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5">
      <div className="container">
        <div className="row">

          {/* Support Numbers */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">SUPPORT NUMBER (24x7)</h6>
            <ul className="list-unstyled">
              <li>› New Booking: +918421777463</li>
              <li>› Existing Booking: +918421777463</li>
              <li>› Attach Taxi/Cab: +918421994130</li>
              <li>› Customer Helpline: +918421777463</li>
            </ul>
          </div>

          {/* Policies */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">POLICIES</h6>
            <ul className="list-unstyled">
              <li>› Terms & Conditions</li>
              <li>› Privacy Policy</li>
              <li>› Refund Policy</li>
              <li>› Cancellation Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">Keep in touch</h6>
            <p>
              S NO 23/2A Wing Sidhivinayak Hights, Abhinav Collage,  
              Narhe, Pune, Maharashtra 411041
            </p>
            <p><strong>Phone:</strong> +918421777463</p>
            <p><strong>Email:</strong> info@ococabs.com</p>
            <div>
              <i className="bi bi-twitter me-2"></i>
              <i className="bi bi-facebook me-2"></i>
              <i className="bi bi-instagram me-2"></i>
              <i className="bi bi-linkedin me-2"></i>
              <i className="bi bi-youtube me-2"></i>
              <i className="bi bi-whatsapp"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-warning text-dark text-center py-3 mt-4">
        ©2025 Copyright Ococabs. All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
