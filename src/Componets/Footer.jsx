import { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaBolt, FaCheckCircle, FaLock, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim().length > 3) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail("");
    }
  };

  const quickLinks = [
    { label: "Overview", href: "#hero" },
    { label: "Design Studio", href: "#customizer" },
    { label: "Core Features", href: "#features" },
    { label: "Biometrics", href: "#metrics" },
    { label: "Hardware Specs", href: "#specs" },
    { label: "Pricing Plans", href: "#pricing" },
  ];

  const supportLinks = [
    { label: "Customer Portal", href: "#faq" },
    { label: "Track Order", href: "#pricing" },
    { label: "Warranty Claim", href: "#pricing" },
    { label: "Companion App", href: "#showcase" },
    { label: "Developer SDK", href: "#specs" },
    { label: "Medical Whitepaper", href: "#metrics" },
  ];

  const socialLinks = [
    { label: "Instagram", icon: <FaInstagram />, href: "https://instagram.com" },
    { label: "YouTube", icon: <FaYoutube />, href: "https://youtube.com" },
    { label: "X (Twitter)", icon: <FaXTwitter />, href: "https://twitter.com" },
    { label: "LinkedIn", icon: <FaLinkedinIn />, href: "https://linkedin.com" },
    { label: "Facebook", icon: <FaFacebookF />, href: "https://facebook.com" },
  ];

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        {/* Brand Card Column */}
        <div className="footer-brand-card">
          <a href="#hero" className="footer-logo">
            <span className="logo-icon-footer">
              <FaBolt />
            </span>
            <span className="footer-logo-text">
              FitTrack<span className="logo-accent">PRO</span>
            </span>
          </a>
          <p className="footer-description">
            Aerospace Grade Titanium smartwatches engineered with 100Hz medical ECG arrays, dual-band satellite navigation, and 14-day ultra endurance.
          </p>

          <div className="footer-system-status">
            <span className="status-dot"></span>
            <span>Cloud & GPS: <strong>100% Operational</strong></span>
          </div>

          <div className="footer-social-wrap">
            <span className="social-follow-label">Follow Us:</span>
            <div className="footer-social" aria-label="FitTrack social media links">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Links Sub-Grid */}
        <div className="footer-links-grid-wrap">
          <div className="footer-links-col">
            <h3 className="footer-section-title">Explore</h3>
            <ul className="footer-link-list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h3 className="footer-section-title">Support</h3>
            <ul className="footer-link-list">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Column with Noida Sector 142 Location */}
        <div className="footer-contact-card">
          <h3 className="footer-section-title">Corporate Office</h3>
          <ul className="footer-contact-items">
            <li>
              <div className="contact-icon-bubble"><FaMapMarkerAlt /></div>
              <div>
                <span className="contact-label">Location</span>
                <p className="contact-val">Sector 142, Noida, Uttar Pradesh, 201305, India</p>
              </div>
            </li>
            <li>
              <div className="contact-icon-bubble"><FaEnvelope /></div>
              <div>
                <span className="contact-label">Email Support</span>
                <a href="mailto:support@fittrack.in" className="contact-val">support@fittrack.in</a>
              </div>
            </li>
            <li>
              <div className="contact-icon-bubble"><FaPhoneAlt /></div>
              <div>
                <span className="contact-label">India Helpline</span>
                <a href="tel:+919876543210" className="contact-val">+91 98765 43210 (24/7)</a>
              </div>
            </li>
          </ul>
        </div>

        {/* Newsletter Card */}
        <div className="footer-newsletter-card">
          <h3 className="footer-section-title">Stay Updated</h3>
          <p className="newsletter-desc">Subscribe to get exclusive launch discounts, workout regimes, and firmware updates.</p>
          
          <form className="footer-form" onSubmit={handleSubscribe}>
            <div className="footer-form-row">
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="footer-submit-btn">
                Subscribe
              </button>
            </div>
            {subscribed && (
              <p className="footer-sub-success">
                <FaCheckCircle /> You are subscribed! Check your inbox for ₹500 welcome coupon.
              </p>
            )}
          </form>

          <div className="footer-security-badge">
            <FaLock className="lock-icon" />
            <span>100% Secure &amp; Encrypted Payments</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} FitTrack India Pvt. Ltd. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms of Service</a>
          <a href="#footer">Warranty Terms</a>
          <a href="#footer">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
