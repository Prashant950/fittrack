import { useState } from "react";
import { FaCheck, FaBolt, FaCrown, FaStar, FaShieldAlt, FaTruck } from "react-icons/fa";

const Pricing = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState("hardware"); // "hardware" or "bundle"

  const tiers = [
    {
      id: "core",
      name: "FitTrack Core",
      tagline: "Essential daily fitness & health monitoring",
      price: billingCycle === "hardware" ? 2999 : 3599,
      originalPrice: 4999,
      isPopular: false,
      badge: "Great Starter",
      features: [
        "Aerospace Aluminum Chassis",
        '1.85" HD AMOLED (1000 Nits)',
        "Continuous Heart Rate & SpO2",
        "Sleep Stages & Step Tracking",
        "7-Day Standard Battery Life",
        "5ATM Water Resistance",
        "1-Year India Warranty",
      ],
      ctaText: "Order FitTrack Core",
    },
    {
      id: "pro",
      name: "FitTrack Pro",
      tagline: "The flagship titanium powerhouse with dual GPS",
      price: billingCycle === "hardware" ? 4999 : 5599,
      originalPrice: 7999,
      isPopular: true,
      badge: "⭐ MOST POPULAR (78% Choose This)",
      features: [
        "Aerospace Grade 5 Titanium Body",
        '1.96" Ultra HD Sapphire AMOLED (2000 Nits)',
        "100Hz Medical-Grade ECG & AFib Detection",
        "Dual-Frequency L1+L5 GPS (5-Satellite)",
        "14-Day Ultra Battery Engine",
        "Bluetooth 5.3 Calling & Voice AI",
        "2 Performance Straps Included (Nylon + Silicon)",
        "2-Year Full Hardware Warranty",
      ],
      ctaText: "Get FitTrack Pro (Best Value)",
    },
    {
      id: "ultra",
      name: "FitTrack Ultra Titanium",
      tagline: "Extreme durability for endurance athletes & divers",
      price: billingCycle === "hardware" ? 8999 : 9599,
      originalPrice: 12999,
      isPopular: false,
      badge: "Pro Athlete Edition",
      features: [
        "DLC Scratch-Proof Obsidian Titanium",
        "10 ATM (100m) Deep Dive Submersible",
        "Integrated Titanium Link Band + Ocean Loop",
        "Dual GPS + Barometric Altimeter & Compass",
        "21-Day Endurance Battery Mode",
        "Emergency SOS & Fall Detection Satellite Beacon",
        "VIP Priority Support & Free Doorstep Replacements",
      ],
      ctaText: "Get FitTrack Ultra",
    },
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="section-heading">
        <p className="eyebrow"><FaCrown style={{ marginRight: 6 }} /> Official India Store</p>
        <h2>Select Your FitTrack Model</h2>
        <p className="section-subtitle">
          All orders include free nationwide express delivery, 30-day money-back guarantee, and official GST invoice.
        </p>
      </div>

      {/* Package Switcher */}
      <div className="pricing-toggle-container">
        <div className="pricing-toggle-pill">
          <button
            type="button"
            className={`pricing-toggle-btn ${billingCycle === "hardware" ? "active" : ""}`}
            onClick={() => setBillingCycle("hardware")}
          >
            Standalone Watch
          </button>
          <button
            type="button"
            className={`pricing-toggle-btn ${billingCycle === "bundle" ? "active" : ""}`}
            onClick={() => setBillingCycle("bundle")}
          >
            Watch + Premium Straps Bundle
            <span className="save-badge">SAVE ₹600</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="pricing-grid">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`pricing-card ${tier.isPopular ? "popular-card" : ""}`}
          >
            {tier.badge && (
              <div className={`pricing-badge-strip ${tier.isPopular ? "glow-strip" : ""}`}>
                {tier.badge}
              </div>
            )}

            <div className="pricing-header">
              <h3 className="pricing-tier-title">{tier.name}</h3>
              <p className="pricing-tagline">{tier.tagline}</p>
            </div>

            <div className="pricing-price-box">
              <span className="currency">₹</span>
              <span className="price-amount">{tier.price.toLocaleString("en-IN")}</span>
              <span className="price-strike">₹{tier.originalPrice.toLocaleString("en-IN")}</span>
              <span className="price-period">one-time</span>
            </div>

            <button
              type="button"
              className={`pricing-cta-btn ${tier.isPopular ? "btn-popular" : "btn-standard"}`}
              onClick={() => onSelectPlan && onSelectPlan(tier)}
            >
              <FaBolt style={{ marginRight: 6 }} /> {tier.ctaText}
            </button>

            <div className="pricing-divider"></div>

            <p className="features-included-title">What's included in the box:</p>
            <ul className="pricing-features">
              {tier.features.map((feat, idx) => (
                <li key={idx}>
                  <FaCheck className="pricing-check-icon" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Reassurance Badges */}
      <div className="pricing-reassurance">
        <div className="reassurance-card">
          <FaTruck className="reassure-icon" />
          <div>
            <strong>Free All-India Express Delivery</strong>
            <p>Dispatched within 24 hours via Bluedart / Delhivery</p>
          </div>
        </div>
        <div className="reassurance-card">
          <FaShieldAlt className="reassure-icon" />
          <div>
            <strong>30-Day Risk-Free Trial</strong>
            <p>100% money-back guarantee, no questions asked</p>
          </div>
        </div>
        <div className="reassurance-card">
          <FaStar className="reassure-icon" />
          <div>
            <strong>2-Year Official Warranty</strong>
            <p>Full doorstep warranty support across India</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
