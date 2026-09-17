import {
  FaHeartbeat,
  FaMoon,
  FaRunning,
  FaMapMarkedAlt,
  FaWater,
  FaBell,
  FaBatteryFull,
  FaSwatchbook,
} from "react-icons/fa";

const features = [
  {
    icon: <FaHeartbeat />,
    title: "100Hz Medical-Grade ECG & HRV",
    tag: "Heart Health",
    stat: "99.8% Precision",
    description: "Continuous optical PPG array and electrical heart sensor alert you to abnormal rhythms and arterial stiffness in real-time.",
  },
  {
    icon: <FaMoon />,
    title: "Circadian Sleep Architecture",
    tag: "Recovery",
    stat: "REM & Deep Stages",
    description: "Tracks deep muscle repair, REM cycles, and nocturnal SpO2 drops with tailored recommendations for deeper restorative sleep.",
  },
  {
    icon: <FaRunning />,
    title: "120+ Auto-Detect Sport Modes",
    tag: "Performance",
    stat: "AI Auto-Log",
    description: "Whether you run, cycle, swim, lift, or climb, FitTrack automatically identifies the workout and logs metabolic strain.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Dual-Frequency L1+L5 GPS",
    tag: "Navigation",
    stat: "2.8s Fix Speed",
    description: "Simultaneous connection to 5 global satellite constellations ensures pinpoint trail accuracy even through deep forests and urban canyons.",
  },
  {
    icon: <FaWater />,
    title: "5 ATM (50m) Water Submersion",
    tag: "Durability",
    stat: "50M Submersible",
    description: "Built for lap pools and open ocean waves with intelligent stroke detection, SWOLF scoring, and auto water expulsion tone.",
  },
  {
    icon: <FaBatteryFull />,
    title: "14-Day Ultra Battery Engine",
    tag: "Power",
    stat: "35m Fast Charge",
    description: "Proprietary dual-chipset architecture delivers up to two full weeks on a single charge. Zero charging anxiety on week-long trips.",
  },
  {
    icon: <FaBell />,
    title: "Smart Voice & Bluetooth Calls",
    tag: "Connectivity",
    stat: "ENC Dual Mic",
    description: "Take high-clarity voice calls, dictate SMS replies, and control your smart home devices directly from your wrist.",
  },
  {
    icon: <FaSwatchbook />,
    title: "200+ Dynamic AMOLED Dials",
    tag: "Customization",
    stat: "Always-On 1Hz",
    description: "Switch seamlessly between analog chronographs, minimal digital aesthetics, and live biometric telemetry faces.",
  },
];

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <p className="eyebrow">Advanced Capabilities</p>
        <h2>Engineered For Every Move You Make</h2>
        <p className="section-subtitle">
          Cutting-edge sensors, aerospace materials, and intelligent software harmonize to deliver the ultimate fitness companion.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature, idx) => (
          <div className="feature-card" key={idx}>
            <div className="feature-card-top">
              <div className="feature-icon-badge">{feature.icon}</div>
              <span className="feature-tag">{feature.tag}</span>
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
            <div className="feature-card-footer">
              <span className="feature-stat-pill">✨ {feature.stat}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
