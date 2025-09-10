import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css"; // <-- add custom CSS for underline

function Header() {
  useEffect(() => {
    const links = document.querySelectorAll(".navbar-nav .nav-link");
    const underline = document.querySelector(".underline");
    const nav = document.querySelector(".navbar-nav");

    function moveUnderlineTo(element) {
      if (!element) return;
      const linkRect = element.getBoundingClientRect();
      const parentRect = nav.getBoundingClientRect();

      underline.style.width = linkRect.width + "px";
      underline.style.left = linkRect.left - parentRect.left + "px";
    }

    function setActiveUnderline() {
      const active = document.querySelector(".navbar-nav .nav-link.active");
      moveUnderlineTo(active);
    }

    // 👉 On hover, move to hovered link
    links.forEach((link) => {
      link.addEventListener("mouseenter", (e) => moveUnderlineTo(e.target));
    });

    // 👉 On mouse leave, return to active link
    nav.addEventListener("mouseleave", setActiveUnderline);

    // 👉 Initial + responsive
    setActiveUnderline();
    window.addEventListener("resize", setActiveUnderline);

    return () => {
      links.forEach((link) => {
        link.replaceWith(link.cloneNode(true)); // quick cleanup
      });
      nav.removeEventListener("mouseleave", setActiveUnderline);
      window.removeEventListener("resize", setActiveUnderline);
    };
  }, []);

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 px-4 px-md-5 position-relative">
        <div className="container-fluid">
          {/* Logo */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="https://storage.googleapis.com/a1aa/image/ce846328-62e5-4a90-2f52-d7bfb7787f24.jpg"
              alt="Yellow taxi logo"
              width="40"
              height="40"
              className="d-inline-block align-text-top me-2"
            />
            <span
              className="fw-bold fs-3"
              style={{ fontFamily: "serif", color: "#2a2a2a" }}
            >
              OcoCabs
            </span>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation Links */}
          <div
            className="collapse navbar-collapse justify-content-end position-relative"
            id="navbarNav"
          >
            <ul className="navbar-nav gap-3 gap-md-4 fs-5 position-relative">
              <li className="nav-item">
                <Link className="nav-link active fw-bold" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark" to="/about">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark" to="/blogs">
                  Blogs
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark" to="/login">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                {/* ✅ Now opens Contact page */}
                <Link className="nav-link text-dark" to="/contact">
                  Contact Us
                </Link>
              </li>
            </ul>

            {/* Yellow underline */}
            <span className="underline"></span>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
