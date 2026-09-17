import { useState } from "react";
import { FaHeartbeat, FaMoon, FaMapMarkedAlt, FaBatteryFull, FaChartLine, FaLungs, FaRunning } from "react-icons/fa";

const HealthMetrics = () => {
  const [activeTab, setActiveTab] = useState("ecg");

  const tabs = [
    { id: "ecg", label: "ECG & Heart Rate", icon: <FaHeartbeat /> },
    { id: "sleep", label: "Sleep Architecture", icon: <FaMoon /> },
    { id: "gps", label: "Dual-Band GPS", icon: <FaMapMarkedAlt /> },
    { id: "recovery", label: "Recovery & VO2 Max", icon: <FaBatteryFull /> },
  ];

  return (
    <section className="health-metrics-section" id="metrics">
      <div className="section-heading">
        <p className="eyebrow"><FaChartLine style={{ marginRight: 6 }} /> Clinical Intelligence</p>
        <h2>Real-Time Biometric Engine</h2>
        <p className="section-subtitle">
          Medical-grade optical sensors running at 100Hz to give you continuous biometric precision with zero delay.
        </p>
      </div>

      {/* Tabs */}
      <div className="metrics-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`metric-tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="metrics-display-panel">
        {activeTab === "ecg" && (
          <div className="metric-panel-grid">
            <div className="metric-info-col">
              <span className="badge-live"><span className="pulse-dot"></span> LIVE SENSOR STREAM</span>
              <h3>Continuous ECG & Optical HRV Monitoring</h3>
              <p>
                FitTrack Pro utilizes dual photodiode array sensors to sample blood volume pulse 100 times per second, alerting you to irregular rhythms (AFib detection) and stress peaks in milliseconds.
              </p>
              <div className="metric-stats-list">
                <div className="stat-pill-box">
                  <span className="stat-num">58 - 165</span>
                  <span className="stat-name">Resting & Max BPM</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">99.4%</span>
                  <span className="stat-name">Clinical Correlation</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">&lt; 30s</span>
                  <span className="stat-name">Instant ECG Report</span>
                </div>
              </div>
            </div>
            <div className="metric-visual-col">
              <div className="ecg-graph-box">
                <div className="ecg-screen-header">
                  <span className="ecg-title"><FaHeartbeat className="heart-icon-pulse" /> Lead-I ECG Recording</span>
                  <span className="ecg-live-bpm">128 BPM</span>
                </div>
                <div className="ecg-wave-container">
                  <svg className="ecg-svg" viewBox="0 0 500 120" preserveAspectRatio="none">
                    <path
                      className="ecg-line"
                      d="M0,60 L50,60 L60,40 L70,80 L80,10 L95,110 L105,60 L140,60 L150,60 L160,40 L170,80 L180,10 L195,110 L205,60 L240,60 L250,60 L260,40 L270,80 L280,10 L295,110 L305,60 L340,60 L350,60 L360,40 L370,80 L380,10 L395,110 L405,60 L440,60 L450,60 L460,40 L470,80 L480,10 L495,110 L500,60"
                    />
                  </svg>
                </div>
                <div className="ecg-footer-labels">
                  <span>Sinus Rhythm Normal</span>
                  <span>HRV: 64ms</span>
                  <span>SpO2: 99%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "sleep" && (
          <div className="metric-panel-grid">
            <div className="metric-info-col">
              <span className="badge-live"><FaMoon /> NEURO-REST ALGORITHM</span>
              <h3>Hypnogram Sleep Stage Intelligence</h3>
              <p>
                Advanced biometric tracking breaks your rest into REM, Deep Sleep, and Light Sleep cycles while monitoring nocturnal breathing stability and room temperature variance.
              </p>
              <div className="metric-stats-list">
                <div className="stat-pill-box">
                  <span className="stat-num">8h 14m</span>
                  <span className="stat-name">Total Sleep Time</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">94 / 100</span>
                  <span className="stat-name">Recovery Sleep Score</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">2h 10m</span>
                  <span className="stat-name">Deep Sleep Muscle Repair</span>
                </div>
              </div>
            </div>
            <div className="metric-visual-col">
              <div className="sleep-stages-chart">
                <div className="stage-row">
                  <span className="stage-name">Awake (3%)</span>
                  <div className="stage-bar-bg"><div className="stage-bar awake" style={{ width: "8%" }}></div></div>
                </div>
                <div className="stage-row">
                  <span className="stage-name">REM Dream (24%)</span>
                  <div className="stage-bar-bg"><div className="stage-bar rem" style={{ width: "32%" }}></div></div>
                </div>
                <div className="stage-row">
                  <span className="stage-name">Light Sleep (48%)</span>
                  <div className="stage-bar-bg"><div className="stage-bar light" style={{ width: "64%" }}></div></div>
                </div>
                <div className="stage-row">
                  <span className="stage-name">Deep Repair (25%)</span>
                  <div className="stage-bar-bg"><div className="stage-bar deep" style={{ width: "42%" }}></div></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "gps" && (
          <div className="metric-panel-grid">
            <div className="metric-info-col">
              <span className="badge-live"><FaMapMarkedAlt /> 5-SATELLITE GNSS</span>
              <h3>Precision Dual-Band Route Mapping</h3>
              <p>
                Harnessing L1+L5 dual frequency bands, FitTrack locks onto GPS, GLONASS, Galileo, BeiDou, and QZSS within 2.8 seconds—ensuring millimetric tracking in dense city skyscrapers or remote alpine trails.
              </p>
              <div className="metric-stats-list">
                <div className="stat-pill-box">
                  <span className="stat-num">12.4 km</span>
                  <span className="stat-name">Recorded Distance</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">4'32" /km</span>
                  <span className="stat-name">Average Pace</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">+340m</span>
                  <span className="stat-name">Elevation Gain</span>
                </div>
              </div>
            </div>
            <div className="metric-visual-col">
              <div className="gps-map-preview">
                <div className="gps-route-overlay">
                  <div className="gps-live-pin"></div>
                  <span className="gps-tag">Live Trail Lock • 5 Satellites Connected</span>
                </div>
                <div className="gps-stats-ribbon">
                  <div><span>Cadence:</span> <strong>178 spm</strong></div>
                  <div><span>Calories:</span> <strong>640 kcal</strong></div>
                  <div><span>Power:</span> <strong>285 W</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "recovery" && (
          <div className="metric-panel-grid">
            <div className="metric-info-col">
              <span className="badge-live"><FaBatteryFull /> AI READINESS SCORE</span>
              <h3>Body Battery & VO2 Max Engine</h3>
              <p>
                Calculates your training load, skin temperature fluctuations, and resting HRV to generate a daily Readiness Score (1-100) so you know when to push for a personal record or take an active recovery day.
              </p>
              <div className="metric-stats-list">
                <div className="stat-pill-box">
                  <span className="stat-num">56.8</span>
                  <span className="stat-name">VO2 Max (Superior)</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">92%</span>
                  <span className="stat-name">Readiness Energy</span>
                </div>
                <div className="stat-pill-box">
                  <span className="stat-num">18h</span>
                  <span className="stat-name">Recommended Recovery</span>
                </div>
              </div>
            </div>
            <div className="metric-visual-col">
              <div className="recovery-circle-card">
                <div className="readiness-gauge">
                  <div className="gauge-outer">
                    <div className="gauge-inner">
                      <span className="gauge-score">92</span>
                      <span className="gauge-label">PRIME ENERGY</span>
                    </div>
                  </div>
                </div>
                <p className="readiness-recommendation">
                  ⚡ <strong>Optimal Training Window:</strong> Your cardiovascular system is primed for high-intensity intervals today.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HealthMetrics;
