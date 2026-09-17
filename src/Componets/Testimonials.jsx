import { FaStar, FaQuoteLeft, FaCheckCircle, FaRunning, FaBiking, FaSwimmer } from "react-icons/fa";

const Testimonials = () => {
  const reviews = [
    {
      name: "Marcus Vance",
      role: "Ultra-Marathoner & Trail Guide",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      sport: "Trail Running",
      sportIcon: <FaRunning />,
      metric: "Ran 100km Alpine Ultra with 42% battery remaining",
      quote:
        "The dual-band GPS is frighteningly accurate even through thick tree cover in the Himalayas. Battery life is genuinely 14+ days. It completely replaced my ₹65,000 Garmin.",
    },
    {
      name: "Dr. Elena Rostova",
      role: "Cardiologist & Triathlete",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      sport: "Triathlon",
      sportIcon: <FaBiking />,
      metric: "Detected minor early AFib episode during sleep",
      quote:
        "As a medical specialist, I was skeptical of wrist ECG claims. FitTrack's 100Hz optical array and algorithmic filtering produce ECG traces that match clinical telemetry.",
    },
    {
      name: "David Kim",
      role: "Open Water Swimmer & CrossFitter",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      sport: "Swimming",
      sportIcon: <FaSwimmer />,
      metric: "50+ Saltwater ocean swims with 0 issues",
      quote:
        "The 5ATM waterproof seal and titanium casing withstand saltwater without corrosion. The stroke recognition and lap SWOLF counter are the most intuitive I've used.",
    },
  ];

  return (
    <section className="testimonials" id="reviews">
      <div className="section-heading">
        <p className="eyebrow"><FaStar style={{ marginRight: 6, color: "#ffb703" }} /> Athlete Endorsements</p>
        <h2 className="testimonial-title">Trusted by Athletes Worldwide</h2>
        <p className="section-subtitle">
          Over 50,000 runners, swimmers, climbers, and biohackers rely on FitTrack Pro for daily biometric precision.
        </p>
      </div>

      <div className="testimonial-grid">
        {reviews.map((rev, idx) => (
          <div className="review-card" key={idx}>
            <div className="review-card-header">
              <div className="review-avatar-wrap">
                <img src={rev.avatar} alt={rev.name} className="review-avatar" />
                <div className="review-user-info">
                  <h4>{rev.name}</h4>
                  <p>{rev.role}</p>
                </div>
              </div>
              <div className="review-badge">
                <FaCheckCircle className="verified-check" /> Verified Buyer
              </div>
            </div>

            <div className="review-stars-row">
              <div className="stars-list">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} color="#ffb703" />
                ))}
              </div>
              <span className="sport-tag">
                {rev.sportIcon} {rev.sport}
              </span>
            </div>

            <div className="review-quote-box">
              <FaQuoteLeft className="quote-icon-bg" />
              <p className="review-text">"{rev.quote}"</p>
            </div>

            <div className="review-metric-pill">
              <strong>Key Stat:</strong> {rev.metric}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
