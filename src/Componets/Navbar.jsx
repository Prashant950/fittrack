import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaBolt, FaShoppingBag, FaArrowRight } from "react-icons/fa";

const Navbar = ({ onOpenOrderModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <a href="#hero" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">
            <FaBolt className="logo-bolt" />
          </span>
          <span className="logo-brand-text">
            FitTrack<span className="logo-accent">PRO</span>
          </span>
          <span className="live-status-pill">
            <span className="pulse-dot"></span> V2.4
          </span>
        </a>

        {/* Desktop Nav links */}
        <nav className="desktop-nav">
          <ul>
            <li><a href="#hero">Overview</a></li>
            <li><a href="#customizer">Studio</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#metrics">Biometrics</a></li>
            <li><a href="#specs">Specs</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </nav>

        {/* Right CTA Actions */}
        <div className="navbar-actions">
          <a
            href="#pricing"
            className="btn-nav-primary desktop-only-btn"
            onClick={onOpenOrderModal}
          >
            <FaShoppingBag style={{ marginRight: 6 }} /> Order Now
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-nav-drawer ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-drawer-header">
          <div className="navbar-logo">
            <span className="logo-icon">
              <FaBolt className="logo-bolt" />
            </span>
            <span className="logo-brand-text">
              FitTrack<span className="logo-accent">PRO</span>
            </span>
          </div>
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        <ul className="mobile-nav-list">
          <li>
            <a href="#hero" onClick={closeMenu}>
              <span>Overview</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#customizer" onClick={closeMenu}>
              <span>Custom Studio</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#features" onClick={closeMenu}>
              <span>Features</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#metrics" onClick={closeMenu}>
              <span>Biometric Engine</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#specs" onClick={closeMenu}>
              <span>Specs & Hardware</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#pricing" onClick={closeMenu}>
              <span>Pricing & Models</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#reviews" onClick={closeMenu}>
              <span>Athlete Reviews</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
          <li>
            <a href="#faq" onClick={closeMenu}>
              <span>FAQ</span> <FaArrowRight className="menu-arrow" />
            </a>
          </li>
        </ul>

        <div className="mobile-nav-footer">
          <button
            type="button"
            className="btn-primary mobile-order-btn"
            onClick={() => {
              closeMenu();
              if (onOpenOrderModal) onOpenOrderModal();
            }}
          >
            <FaShoppingBag style={{ marginRight: 8 }} /> Pre-Order FitTrack Pro (₹4,999)
          </button>
        </div>
      </div>

      {/* Smooth Backdrop Overlay */}
      {isMenuOpen && <div className="mobile-backdrop" onClick={closeMenu}></div>}
    </header>
  );
};

export default Navbar;
