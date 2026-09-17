import { useState } from "react";
import "./App.css";
import Navbar from "./Componets/Navbar";
import Hero from "./Componets/Hero";
import TrustBar from "./Componets/TrustBar";
import WatchCustomizer from "./Componets/WatchCustomizer";
import Features from "./Componets/Features";
import HealthMetrics from "./Componets/HealthMetrics";
import Showcase from "./Componets/Showcase";
import TechSpecs from "./Componets/TechSpecs";
import Pricing from "./Componets/Pricing";
import Testimonials from "./Componets/Testimonials";
import FAQ from "./Componets/FAQ";
import Footer from "./Componets/Footer";
import { FaTimes, FaCheckCircle, FaShieldAlt, FaBolt, FaLock } from "react-icons/fa";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({
    id: "pro",
    name: "FitTrack Pro (Titanium Flagship)",
    price: 4999,
  });
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
    strapColor: "Midnight Obsidian",
  });

  const handleOpenModal = (plan = null) => {
    if (plan && plan.name) {
      setSelectedPlan({
        id: plan.id || "pro",
        name: plan.name,
        price: plan.price || 4999,
      });
    }
    setOrderSuccess(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setOrderSuccess(true);
  };

  return (
    <div className="App">
      <Navbar onOpenOrderModal={() => handleOpenModal()} />
      <Hero onOpenOrderModal={() => handleOpenModal()} />
      <TrustBar />
      <WatchCustomizer />
      <Features />
      <HealthMetrics />
      <Showcase />
      <TechSpecs />
      <Pricing onSelectPlan={handleOpenModal} />
      <Testimonials />
      <FAQ />

      {/* Final Pre-Footer Call to Action Banner */}
      <section className="cta-banner-section">
        <div className="cta-banner-card">
          <div className="cta-banner-content">
            <span className="badge-live"><FaBolt /> 30-DAY RISK-FREE EXPERIENCE</span>
            <h2>Ready to Transform Your Fitness & Health?</h2>
            <p>
              Join 50,000+ athletes unlocking peak stamina, deeper sleep recovery, and precision biometric intelligence.
            </p>
            <div className="cta-banner-actions">
              <button
                type="button"
                className="btn-primary cta-large-btn"
                onClick={() => handleOpenModal()}
              >
                Order FitTrack Pro Today (₹4,999)
              </button>
              <span className="cta-subtext">
                <FaShieldAlt /> 2-Year Warranty • 100% Doorstep Delivery • 30-Day Money Back Guarantee
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Interactive Quick Order / Checkout Modal */}
      {isModalOpen && (
        <div className="order-modal-overlay" onClick={handleCloseModal}>
          <div
            className="order-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={handleCloseModal}
              aria-label="Close checkout modal"
            >
              <FaTimes />
            </button>

            {!orderSuccess ? (
              <div className="modal-body">
                <div className="modal-header">
                  <div className="modal-icon-badge">
                    <FaBolt />
                  </div>
                  <h3>Complete Your Order</h3>
                  <p>Free All-India Express Courier Delivery with 2-Year Warranty.</p>
                </div>

                <div className="modal-plan-summary">
                  <div>
                    <strong>{selectedPlan.name}</strong>
                    <p>Includes Magnetic Fast Puck & Free Straps</p>
                  </div>
                  <div className="modal-price">₹{selectedPlan.price.toLocaleString("en-IN")}</div>
                </div>

                <form onSubmit={handleSubmitOrder} className="checkout-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        placeholder="rahul@example.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>City & State</label>
                      <input
                        type="text"
                        placeholder="e.g. Noida, UP"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Preferred Strap</label>
                      <select
                        value={formData.strapColor}
                        onChange={(e) => setFormData({ ...formData, strapColor: e.target.value })}
                      >
                        <option value="Midnight Obsidian">Midnight Obsidian (Black)</option>
                        <option value="Aerospace Titanium">Aerospace Titanium (Silver)</option>
                        <option value="Ocean Azure">Ocean Azure (Blue)</option>
                        <option value="Apex Crimson">Apex Crimson (Sport Red)</option>
                      </select>
                    </div>
                  </div>

                  <div className="order-summary-box">
                    <div className="summary-line">
                      <span>Subtotal:</span>
                      <strong>₹{selectedPlan.price.toLocaleString("en-IN")}.00</strong>
                    </div>
                    <div className="summary-line">
                      <span>All-India Express Delivery:</span>
                      <strong className="text-free">FREE (₹0.00)</strong>
                    </div>
                    <div className="summary-line total-line">
                      <span>Total Payable:</span>
                      <strong className="total-amount">₹{selectedPlan.price.toLocaleString("en-IN")}.00</strong>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary modal-submit-btn">
                    <FaLock style={{ marginRight: 8 }} /> Confirm & Proceed to Fast Checkout
                  </button>
                  <p className="checkout-guarantee-note">
                    <FaShieldAlt /> 256-Bit Encrypted • Cash on Delivery / UPI Available • 30-Day Returns
                  </p>
                </form>
              </div>
            ) : (
              <div className="order-success-screen">
                <FaCheckCircle className="success-big-icon" />
                <h3>Order Confirmed!</h3>
                <p>
                  Thank you, <strong>{formData.name || "Customer"}</strong>! We’ve sent your dispatch notification and receipt to <strong>{formData.email || "your email"}</strong>.
                </p>
                <div className="success-details-card">
                  <div><span>Item:</span> <strong>{selectedPlan.name}</strong></div>
                  <div><span>Strap:</span> <strong>{formData.strapColor}</strong></div>
                  <div><span>Delivery:</span> <strong>Free Express (2-3 Business Days)</strong></div>
                  <div><span>Location:</span> <strong>{formData.address || "Noida"}</strong></div>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleCloseModal}
                  style={{ marginTop: "1.5rem", width: "100%" }}
                >
                  Back to FitTrack Experience
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
