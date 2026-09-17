import { useState } from "react";
import { FaMobileAlt, FaSync, FaChartBar, FaApple, FaAndroid, FaShieldAlt } from "react-icons/fa";
import showcaseImg from "../assets/showcase_app.jpg";

const Showcase = () => {
  const [activeHighlight, setActiveHighlight] = useState(0);

  const highlights = [
    {
      title: "Real-Time Biometric Cloud Sync",
      desc: "Instant sub-second synchronization with iOS Apple Health, Strava, and Google Fit without draining phone battery.",
      icon: <FaSync />,
    },
    {
      title: "Deep Health Analytics & Trends",
      desc: "Weekly HRV baseline tracking, sleep cycle breakdown, and cardiovascular recovery trend lines over 12 months.",
      icon: <FaChartBar />,
    },
    {
      title: "Encrypted & HIPAA-Compliant Privacy",
      desc: "Your health records remain end-to-end encrypted on-device with zero ad tracking or commercial data sharing.",
      icon: <FaShieldAlt />,
    },
  ];

  return (
    <section className="showcase" id="showcase">
      <div className="showcase-inner">
        <div className="showcase-content">
          <p className="eyebrow"><FaMobileAlt style={{ marginRight: 6 }} /> Ecosystem & App</p>
          <h2 className="showcase-title">
            Your Health Command Center on Wrist & Smartphone
          </h2>
          <p className="showcase-description">
            The FitTrack companion app unlocks your raw biometric potential. Visualize multi-stage sleep architecture, map mountain climbs in 3D, and generate doctor-ready PDF ECG exports in seconds.
          </p>

          <div className="showcase-highlights-list">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className={`showcase-highlight-card ${activeHighlight === idx ? "active" : ""}`}
                onClick={() => setActiveHighlight(idx)}
              >
                <div className="highlight-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="compatibility-row">
            <span>Seamlessly syncs with:</span>
            <div className="platform-badges">
              <span className="platform-tag"><FaApple /> iOS 14+</span>
              <span className="platform-tag"><FaAndroid /> Android 8+</span>
              <span className="platform-tag">Strava</span>
              <span className="platform-tag">Apple Health</span>
            </div>
          </div>
        </div>

        <div className="showcase-image-col">
          <div className="showcase-image-wrapper">
            <img
              src={showcaseImg}
              alt="FitTrack Pro Smartphone Companion App & Smartwatch"
              className="showcase-main-img"
            />
            <div className="showcase-floating-card">
              <span className="live-dot-green"></span>
              <div>
                <strong>Live Sync Active</strong>
                <small>Biometrics Synced 2s ago</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
