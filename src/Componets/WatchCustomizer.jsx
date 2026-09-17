import { useState } from "react";
import { FaCheck, FaPalette, FaFire, FaHeart, FaRunning } from "react-icons/fa";
import heroWatchImg from "../assets/hero_watch.jpg";

const WatchCustomizer = () => {
  const [selectedFinish, setSelectedFinish] = useState("titanium");
  const [selectedDial, setSelectedDial] = useState("cyberpunk");
  const [selectedStrap, setSelectedStrap] = useState("sport-loop");

  const finishes = [
    { id: "titanium", name: "Aerospace Titanium", color: "#8E9AA8", glow: "rgba(142, 154, 168, 0.4)", desc: "Grade 5 brushed titanium with ultra-lightweight durability." },
    { id: "midnight", name: "Midnight Obsidian", color: "#161922", glow: "rgba(0, 212, 255, 0.4)", desc: "Diamond-Like Carbon (DLC) coating for scratch resistance." },
    { id: "azure", name: "Ocean Azure", color: "#00b4d8", glow: "rgba(0, 180, 216, 0.5)", desc: "Anodized deep marine tone inspired by ocean depths." },
    { id: "crimson", name: "Apex Crimson", color: "#e63946", glow: "rgba(230, 57, 70, 0.5)", desc: "High-octane racing red accents with matte finish." },
  ];

  const dials = [
    { id: "cyberpunk", name: "Neon Cyberpunk", bpm: "132 BPM", steps: "8,420", calories: "540 kcal", tag: "Most Dynamic" },
    { id: "chrono", name: "Pro Chrono Sport", bpm: "118 BPM", steps: "12,150", calories: "780 kcal", tag: "Athletic" },
    { id: "minimal", name: "OLED Minimalist", bpm: "74 BPM", steps: "6,300", calories: "320 kcal", tag: "Clean & Sleek" },
    { id: "vital", name: "Medical Biometrics", bpm: "126 BPM", steps: "9,890", calories: "610 kcal", tag: "Health Focus" },
  ];

  const straps = [
    { id: "sport-loop", name: "Breathable Hydro Loop", material: "Nano-weave Nylon" },
    { id: "fluoro", name: "Fluoroelastomer Active", material: "High-durability Silicon" },
    { id: "titanium-link", name: "Titanium Precision Link", material: "Pure Titanium Clasp" },
  ];

  const currentFinishObj = finishes.find((f) => f.id === selectedFinish) || finishes[0];
  const currentDialObj = dials.find((d) => d.id === selectedDial) || dials[0];

  return (
    <section className="watch-customizer-section" id="customizer">
      <div className="section-heading">
        <p className="eyebrow"><FaPalette style={{ marginRight: 6 }} /> Design Studio</p>
        <h2>Customize Your FitTrack Pro</h2>
        <p className="section-subtitle">
          Personalize aerospace materials, strap textures, and dynamic AMOLED watch dials in real-time.
        </p>
      </div>

      <div className="customizer-container">
        {/* Watch Live Visualizer Display */}
        <div className="customizer-preview-card">
          <div
            className="watch-frame-glow"
            style={{
              boxShadow: `0 0 60px ${currentFinishObj.glow}`,
              borderColor: currentFinishObj.color,
            }}
          >
            <div className="watch-display-mockup">
              <img
                src={heroWatchImg}
                alt="FitTrack Customizer View"
                className="customizer-watch-image"
                style={{
                  filter:
                    selectedFinish === "azure"
                      ? "hue-rotate(170deg) saturate(1.2)"
                      : selectedFinish === "crimson"
                      ? "hue-rotate(320deg) saturate(1.3)"
                      : selectedFinish === "midnight"
                      ? "brightness(0.85) contrast(1.2)"
                      : "none",
                }}
              />

              {/* Floating Dynamic Metric Tags */}
              <div className="dial-overlay-badge top-right">
                <span className="pulse-dot"></span>
                <FaHeart style={{ color: "#ff4d6d" }} /> {currentDialObj.bpm}
              </div>
              <div className="dial-overlay-badge bottom-left">
                <FaRunning style={{ color: "#00d4ff" }} /> {currentDialObj.steps} Steps
              </div>
              <div className="dial-overlay-badge bottom-right">
                <FaFire style={{ color: "#ff9f1c" }} /> {currentDialObj.calories}
              </div>
            </div>
          </div>

          <div className="customizer-active-summary">
            <div className="summary-pill">
              <span>Finish:</span> <strong>{currentFinishObj.name}</strong>
            </div>
            <div className="summary-pill">
              <span>Dial:</span> <strong>{currentDialObj.name}</strong>
            </div>
            <div className="summary-pill">
              <span>Band:</span> <strong>{straps.find(s => s.id === selectedStrap)?.name}</strong>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="customizer-controls">
          {/* Step 1: Case Finish */}
          <div className="control-group">
            <label className="control-label">
              <span className="step-num">1</span> Select Casing Finish
            </label>
            <div className="finish-options">
              {finishes.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`finish-btn ${selectedFinish === f.id ? "active" : ""}`}
                  onClick={() => setSelectedFinish(f.id)}
                >
                  <span className="color-swatch" style={{ background: f.color }}>
                    {selectedFinish === f.id && <FaCheck className="check-icon" />}
                  </span>
                  <span className="finish-text">{f.name}</span>
                </button>
              ))}
            </div>
            <p className="finish-desc">{currentFinishObj.desc}</p>
          </div>

          {/* Step 2: AMOLED Dial Theme */}
          <div className="control-group">
            <label className="control-label">
              <span className="step-num">2</span> Select AMOLED Dial Interface
            </label>
            <div className="dial-options-grid">
              {dials.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`dial-card ${selectedDial === d.id ? "active" : ""}`}
                  onClick={() => setSelectedDial(d.id)}
                >
                  <span className="dial-tag">{d.tag}</span>
                  <h4>{d.name}</h4>
                  <div className="dial-stats-row">
                    <span>{d.bpm}</span> • <span>{d.steps}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Strap Style */}
          <div className="control-group">
            <label className="control-label">
              <span className="step-num">3</span> Choose Performance Strap
            </label>
            <div className="strap-options">
              {straps.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`strap-btn ${selectedStrap === s.id ? "active" : ""}`}
                  onClick={() => setSelectedStrap(s.id)}
                >
                  <div>
                    <strong className="strap-name">{s.name}</strong>
                    <span className="strap-mat">{s.material}</span>
                  </div>
                  {selectedStrap === s.id && <FaCheck className="check-active" />}
                </button>
              ))}
            </div>
          </div>

          <div className="customizer-action-row">
            <a href="#pricing" className="btn-primary customizer-order-btn">
              Configure & Pre-Order This Build (₹4,999)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WatchCustomizer;
