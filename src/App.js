import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import BookingForm from "./components/BookingForm";
import AboutUs from "./components/AboutUs";
import Testimonials from "./components/Testimonials";
import WhyChooseUs from "./components/WhyChooseUs";
import CallToBook from "./components/CallToBook";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Contact from "./components/Contact";  // ✅ Added

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <BookingForm />
              <AboutUs />
              <Testimonials />
              <WhyChooseUs />
              <CallToBook />
            </>
          }
        />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* ✅ Contact page */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
