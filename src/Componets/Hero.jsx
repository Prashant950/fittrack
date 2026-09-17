import { useState, useEffect } from "react";
import { FaHeart, FaFire, FaRunning, FaBolt, FaShieldAlt, FaStar, FaPlay } from "react-icons/fa";
import heroWatchImg from "../assets/hero_watch.jpg";

const Hero = ({ onOpenOrderModal }) => {
  const [bpm, setBpm] = useState(132);
  const [steps, setSteps] = useState(8420);

  // Micro animation: live heart rate & steps tick
  useEffect(() => {
    const interval = setInterval(() => {
      setBpm((prev) => 128 + Math.floor(Math.random() * 9));
      setSteps((prev) => prev + Math.floor(Math.random() * 3));
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-grid-container">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-badge-pill">
            <span className="pulse-dot"></span>
            <span>NEXT-GEN TITANIUM SMARTWATCH</span>
            <span className="badge-highlight">NEW 2026 RELEASE</span>
          </div>

          <h1 className="hero-title">
            Precision Fitness. <br />
            <span className="gradient-text">Clinical Biometrics.</span>
          </h1>

          <p className="hero-description">
            Experience aerospace-grade Titanium, 14-day ultra battery, 100Hz medical ECG & dual-band GPS. Designed for high-performance athletes and everyday champions across India.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary hero-main-btn"
              onClick={onOpenOrderModal}
            >
              <FaBolt style={{ marginRight: 8 }} /> Get FitTrack Pro — ₹4,999
            </button>
            <a href="#customizer" className="btn-secondary">
              <FaPlay style={{ marginRight: 8, fontSize: "0.8em" }} /> Launch 3D Studio
            </a>
          </div>

          <div className="hero-guarantee-row">
            <div className="guarantee-item">
              <FaShieldAlt className="guarantee-icon" /> 2-Year Full Warranty
            </div>
            <div className="guarantee-item">
              <FaBolt className="guarantee-icon" /> Free All-India Express Delivery
            </div>
            <div className="guarantee-item">
              <div className="stars-mini">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} color="#ffb703" />
                ))}
              </div>
              <span>4.9 / 5 (3,400+ Reviews)</span>
            </div>
          </div>
        </div>

        {/* Right Smartwatch Visual with Live Floating Metric Badges */}
        <div className="hero-image-wrapper">
          <div className="hero-glow-backdrop"></div>
          
          <div className="watch-hero-container">
            <img
              src={heroWatchImg}
              alt="FitTrack Pro Smartwatch Displaying Live Biometrics"
              className="hero-watch-img"
            />

            {/* Floating Live Metric Card 1: Heart Rate */}
            <div className="floating-metric-card card-bpm">
              <div className="metric-icon-box bpm-icon">
                <FaHeart className="pulse-icon" />
              </div>
              <div className="metric-card-text">
                <span className="card-label">Live Cardio Zone</span>
                <strong className="card-value">{bpm} <span className="unit">BPM</span></strong>
              </div>
            </div>

            {/* Floating Live Metric Card 2: Steps */}
            <div className="floating-metric-card card-steps">
              <div className="metric-icon-box step-icon">
                <FaRunning />
              </div>
              <div className="metric-card-text">
                <span className="card-label">Daily Goal (84%)</span>
                <strong className="card-value">{steps.toLocaleString()} <span className="unit">steps</span></strong>
              </div>
            </div>

            {/* Floating Live Metric Card 3: Calorie & Battery */}
            <div className="floating-metric-card card-energy">
              <div className="metric-icon-box energy-icon">
                <FaFire />
              </div>
              <div className="metric-card-text">
                <span className="card-label">Active Burn</span>
                <strong className="card-value">620 <span className="unit">kcal</span></strong>
              </div>
              <div className="battery-mini-tag">
                <FaBolt /> 88%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Key Specs Bar */}
      <div className="hero-specs-ticker">
        <div className="ticker-item">
          <strong>14 DAYS</strong>
          <span>Battery Life</span>
        </div>
        <div className="ticker-divider"></div>
        <div className="ticker-item">
          <strong>1.96" AMOLED</strong>
          <span>2000 Nits Sapphire</span>
        </div>
        <div className="ticker-divider"></div>
        <div className="ticker-item">
          <strong>5 ATM (50M)</strong>
          <span>Waterproof Rating</span>
        </div>
        <div className="ticker-divider"></div>
        <div className="ticker-item">
          <strong>DUAL L1+L5</strong>
          <span>5-Satellite GPS</span>
        </div>
        <div className="ticker-divider"></div>
        <div className="ticker-item">
          <strong>120+ MODES</strong>
          <span>Auto-Sport Recognition</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
