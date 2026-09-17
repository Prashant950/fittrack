import { FaShieldAlt, FaAward, FaBolt, FaHeartbeat, FaSyncAlt } from "react-icons/fa";

const TrustBar = () => {
  const stats = [
    { value: "50,000+", label: "Active Athletes Worldwide", icon: <FaAward /> },
    { value: "99.8%", label: "Heart Rate ECG Accuracy", icon: <FaHeartbeat /> },
    { value: "14 Days", label: "Ultra Battery On Single Charge", icon: <FaBolt /> },
    { value: "50M Water", label: "5ATM Submersible Rating", icon: <FaShieldAlt /> },
    { value: "0.2s", label: "Instant Sync Speed", icon: <FaSyncAlt /> },
  ];

  const publications = ["TechRadar", "WIRED", "Forbes", "The Verge", "Men's Health", "Healthline"];

  return (
    <div className="trust-bar-section">
      <div className="trust-stats-grid">
        {stats.map((stat, idx) => (
          <div className="trust-stat-card" key={idx}>
            <div className="stat-icon-wrapper">{stat.icon}</div>
            <div className="stat-info">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="trust-press">
        <p className="trust-press-title">RECOGNIZED & FEATURED BY GLOBAL TECH LEADERS</p>
        <div className="trust-press-logos">
          {publications.map((pub, idx) => (
            <span key={idx} className="press-logo-badge">{pub}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
