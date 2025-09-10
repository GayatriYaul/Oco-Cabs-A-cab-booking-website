import React, { useState } from "react";

function BookingForm() {
  const [tripType, setTripType] = useState("oneway");

  return (
    <div className="bg-white min-vh-100">
      {/* 🔹 Top banner */}
      <div className="w-100 bg-primary text-center py-5">
        <h1 className="text-light fw-bold display-5">
          GET UP TO 30% OFF FOR FIRST BOOKING
        </h1>
      </div>

      {/* 🔹 Booking form */}
      <div className="container position-relative" style={{ marginTop: "-40px" }}>
        <div className="card shadow-lg border-0 rounded-4 p-4">
          <form className="row g-4 align-items-end">
            {/* Trip type buttons */}
            <div className="col-12 d-flex justify-content-start gap-3 mb-3">
              <button
                type="button"
                className={`btn ${tripType === "oneway" ? "btn-warning" : "btn-outline-warning"} fw-bold`}
                onClick={() => setTripType("oneway")}
              >
                ONE-WAY
              </button>
              <button
                type="button"
                className={`btn ${tripType === "roundtrip" ? "btn-warning" : "btn-outline-warning"} fw-bold`}
                onClick={() => setTripType("roundtrip")}
              >
                ROUND TRIP
              </button>
              <button
                type="button"
                className={`btn ${tripType === "dayrental" ? "btn-warning" : "btn-outline-warning"} fw-bold`}
                onClick={() => setTripType("dayrental")}
              >
                DAY RENTAL
              </button>
            </div>

            {/* 🔹 One-Way Form */}
            {tripType === "oneway" && (
              <>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Pick Up Location</label>
                  <input type="text" className="form-control" placeholder="Enter pick up location" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Drop Location</label>
                  <select className="form-select" defaultValue="">
                    <option value="" disabled>Enter drop location</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Journey Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Journey Time</label>
                  <input type="time" className="form-control" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Mobile No.</label>
                  <input type="tel" className="form-control" />
                </div>
                <div className="col-md-3">
                  <button type="submit" className="btn btn-warning w-100 fw-bold">
                    Find Cab
                  </button>
                </div>
              </>
            )}

            {/* 🔹 Round Trip Form */}
            {tripType === "roundtrip" && (
              <>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Pick Up Location</label>
                  <input type="text" className="form-control" placeholder="Enter pick up location" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Drop Location</label>
                  <select className="form-select" defaultValue="">
                    <option value="" disabled>Enter drop location</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Journey Date & Time</label>
                  <input type="datetime-local" className="form-control" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Return Date</label>
                  <input type="datetime-local" className="form-control" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Mobile No.</label>
                  <input type="tel" className="form-control" />
                </div>
                <div className="col-md-3">
                  <button type="submit" className="btn btn-warning w-100 fw-bold">
                    Find Cab
                  </button>
                </div>
              </>
            )}

            {/* 🔹 Day Rental Form */}
            {tripType === "dayrental" && (
              <>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">City</label>
                  <select className="form-select">
                    <option>Select City</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Rental Package</label>
                  <select className="form-select">
                    <option>8 hrs - 80 kms</option>
                    <option>10 hrs - 100 kms</option>
                    <option>12 hrs - 120 kms</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Journey Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Journey Time</label>
                  <input type="time" className="form-control" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Mobile No.</label>
                  <input type="tel" className="form-control" />
                </div>
                <div className="col-md-3">
                  <button type="submit" className="btn btn-warning w-100 fw-bold">
                    Find Cab
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>

      {/* 🔹 Scroll to top button */}
      <button
        aria-label="Scroll to top"
        className="btn btn-warning rounded-circle position-fixed bottom-0 end-0 m-4 shadow"
        style={{ width: "60px", height: "60px" }}
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </div>
  );
}

export default BookingForm;
