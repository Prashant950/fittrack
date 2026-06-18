import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#testimonials' },
  ]

  const supportLinks = [
    { label: 'Product Support', href: 'mailto:support@fittrack.com' },
    { label: 'Warranty', href: '#pricing' },
    { label: 'Bulk Orders', href: 'mailto:sales@fittrack.com' },
    { label: 'Privacy Policy', href: '#footer' },
  ]

  const socialLinks = [
    { label: 'Facebook',  icon: <FaFacebookF />, href: 'https://www.facebook.com/fittrack' },
    { label: 'Instagram', icon: <FaInstagram />, href: 'https://www.instagram.com/fittrack' },
    { label: 'X', icon: <FaXTwitter />, href: 'https://www.twitter.com/fittrack' },
    { label: 'LinkedIn', icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/company/fittrack' },
  ]

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="footer-logo">FitTrack</a>
          <p className="footer-description">
            Smart health tracking, long battery life, and everyday fitness insights in one modern smartwatch.
          </p>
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

        <div className="footer-column">
          <h3>Explore</h3>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <ul>
            {supportLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column footer-contact-column">
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li>
              <span>Email</span>
              <a href="mailto:info@fittrack.com">info@fittrack.com</a>
            </li>
            <li>
              <span>Phone</span>
              <a href="tel:+919854587415">+91 98545 87415</a>
            </li>
            <li>
              <span>Hours</span>
              <p>Mon-Sat, 9 AM - 7 PM</p>
            </li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Get launch offers, product tips, and health tracking updates.</p>
          <form className="footer-form" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email">Email address</label>
            <div className="footer-form-row">
              <input id="footer-email" type="email" placeholder="you@example.com" />
              <button type="submit">Join</button>
            </div>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} FitTrack. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#footer">Terms</a>
          <a href="#footer">Privacy</a>
          <a href="#footer">Cookies</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
