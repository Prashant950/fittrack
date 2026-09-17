import { FaCheckCircle, FaTimesCircle, FaMicrochip, FaBatteryThreeQuarters, FaMobileAlt, FaShieldAlt } from "react-icons/fa";

const TechSpecs = () => {
  const specs = [
    {
      category: "Display & Optics",
      icon: <FaMicrochip />,
      items: [
        { label: "Screen", value: '1.96" Ultra HD AMOLED (410x502 px)' },
        { label: "Peak Brightness", value: "2,000 Nits (Sunlight readable)" },
        { label: "Glass Protection", value: "Curved Sapphire Crystal Glass" },
        { label: "Always-On Display", value: "Custom 1Hz Low-power Mode" },
      ],
    },
    {
      category: "Battery & Charging",
      icon: <FaBatteryThreeQuarters />,
      items: [
        { label: "Battery Life", value: "14 Days typical / 7 Days heavy use" },
        { label: "GPS Continuous", value: "Up to 48 Hours active logging" },
        { label: "Fast Charge", value: "0 to 80% in 35 minutes" },
        { label: "Charger Type", value: "Magnetic Wireless Fast Puck" },
      ],
    },
    {
      category: "Durability & Materials",
      icon: <FaShieldAlt />,
      items: [
        { label: "Case Material", value: "Aerospace Grade 5 Titanium" },
        { label: "Water Resistance", value: "5 ATM (50 meters depth)" },
        { label: "Temperature Range", value: "-20°C to +55°C Extreme Test" },
        { label: "Weight", value: "48 grams (without strap)" },
      ],
    },
    {
      category: "Connectivity & OS",
      icon: <FaMobileAlt />,
      items: [
        { label: "Bluetooth", value: "Bluetooth 5.3 BLE + NFC Payments" },
        { label: "Satellite GNSS", value: "Dual-Frequency L1+L5 (5 Systems)" },
        { label: "Compatibility", value: "iOS 14.0+ and Android 8.0+" },
        { label: "App Integration", value: "Apple Health, Strava, Google Fit" },
      ],
    },
  ];

  const comparison = [
    { feature: "Aerospace Titanium Body", fittrack: true, regularWatch: false, fitnessBand: false },
    { feature: "14-Day Battery Life", fittrack: true, regularWatch: false, fitnessBand: true },
    { feature: "Continuous Medical ECG & SpO2", fittrack: true, regularWatch: true, fitnessBand: false },
    { feature: "Dual-Frequency L1+L5 GPS", fittrack: true, regularWatch: false, fitnessBand: false },
    { feature: "5ATM Submersible Waterproof", fittrack: true, regularWatch: true, fitnessBand: true },
    { feature: "Zero Subscription Fee for Base App", fittrack: true, regularWatch: false, fitnessBand: false },
    { feature: "1.96\" 2000 Nits Sapphire AMOLED", fittrack: true, regularWatch: false, fitnessBand: false },
  ];

  return (
    <section className="tech-specs-section" id="specs">
      <div className="section-heading">
        <p className="eyebrow"><FaShieldAlt style={{ marginRight: 6 }} /> Engineering & Hardware</p>
        <h2>Technical Specifications</h2>
        <p className="section-subtitle">
          Built without compromise. Every millimeter engineered for high-altitude expeditions, ocean dives, and everyday style.
        </p>
      </div>

      <div className="specs-grid">
        {specs.map((sec, idx) => (
          <div className="spec-card" key={idx}>
            <div className="spec-card-header">
              <span className="spec-icon">{sec.icon}</span>
              <h3>{sec.category}</h3>
            </div>
            <ul className="spec-list">
              {sec.items.map((it, i) => (
                <li key={i} className="spec-item">
                  <span className="spec-item-label">{it.label}</span>
                  <strong className="spec-item-val">{it.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="comparison-wrapper">
        <h3 className="comparison-heading">How FitTrack Pro Compares</h3>
        <div className="table-responsive">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature / Capability</th>
                <th className="highlight-col">FitTrack Pro (₹4,999)</th>
                <th>Standard Smartwatches (₹14,999+)</th>
                <th>Basic Fitness Bands (₹1,999)</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td className="highlight-cell">
                    {row.fittrack ? <FaCheckCircle className="icon-check" /> : <FaTimesCircle className="icon-cross" />}
                  </td>
                  <td>
                    {row.regularWatch ? <FaCheckCircle className="icon-check faint" /> : <FaTimesCircle className="icon-cross" />}
                  </td>
                  <td>
                    {row.fitnessBand ? <FaCheckCircle className="icon-check faint" /> : <FaTimesCircle className="icon-cross" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default TechSpecs;
