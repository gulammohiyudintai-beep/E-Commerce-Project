import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row g-4">

          {/* Company Info */}
          <div className="col-lg-4">
            <h4 className="fw-bold text-primary">YourBrand</h4>
            <p className="text-secondary">
              Creating modern digital experiences with innovative solutions
              and cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-secondary text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-secondary text-decoration-none">About</a></li>
              <li><a href="/services" className="text-secondary text-decoration-none">Services</a></li>
              <li><a href="/contact" className="text-secondary text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-4">
            <h6 className="fw-bold mb-3">Services</h6>
            <ul className="list-unstyled">
              <li className="text-secondary">Web Development</li>
              <li className="text-secondary">UI/UX Design</li>
              <li className="text-secondary">Mobile Apps</li>
              <li className="text-secondary">SEO Optimization</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-4">
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="text-secondary mb-1">
              <i className="bi bi-geo-alt-fill me-2"></i>
              Ahmedabad, Gujarat
            </p>
            <p className="text-secondary mb-1">
              <i className="bi bi-envelope-fill me-2"></i>
              hello@example.com
            </p>
            <p className="text-secondary">
              <i className="bi bi-telephone-fill me-2"></i>
              +91 98765 43210
            </p>

            <div className="mt-3">
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle me-2">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle me-2">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle me-2">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle">
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-2 mb-md-0 text-secondary">
            © {new Date().getFullYear()} YourBrand. All Rights Reserved.
          </p>

          <div>
            <a href="#" className="text-secondary text-decoration-none me-3">
              Privacy Policy
            </a>
            <a href="#" className="text-secondary text-decoration-none">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;