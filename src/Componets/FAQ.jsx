import { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How long does the battery really last on a single charge?",
      a: "FitTrack Pro delivers a full 14 days under typical use (continuous heart rate monitoring, sleep tracking, 45 minutes of daily workout tracking, and smartphone notifications). With active dual-band GPS constantly recording outdoor runs, the battery provides up to 48 hours of continuous route logging.",
    },
    {
      q: "Is FitTrack Pro compatible with iPhone and Android phones?",
      a: "Yes! FitTrack seamlessly connects with both iOS (iOS 14.0 or newer) and Android (Android 8.0 or newer) devices via Bluetooth 5.3 BLE. It instantly syncs with Apple Health, Strava, and Google Fit.",
    },
    {
      q: "Can I wear FitTrack Pro while swimming and ocean diving?",
      a: "Absolutely. FitTrack Pro has a certified 5ATM (50 meters) water resistance rating, making it completely safe for lap swimming, ocean swims, showering, and water sports. It includes a dedicated Swim Lap & Stroke Recognition mode.",
    },
    {
      q: "Does the watch require any mandatory monthly subscription?",
      a: "No! All core health tracking, ECG reports, sleep analysis, GPS tracking, and mobile companion app features are 100% free for life with no hidden fees. We also offer an optional AI Health Coach Pro plan for personalized marathon and diet regimes.",
    },
    {
      q: "What is the warranty and return policy?",
      a: "Every FitTrack smartwatch comes with a 30-day risk-free money-back guarantee and a comprehensive 2-Year International Hardware Warranty covering any manufacturing defects.",
    },
    {
      q: "Can I make phone calls and reply to messages from the watch?",
      a: "Yes. FitTrack Pro features an integrated HD microphone and speaker with ENC (Environmental Noise Cancellation), enabling crystal-clear Bluetooth calls, quick SMS voice replies, and access to Siri / Google Assistant right from your wrist.",
    },
  ];

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="section-heading">
        <p className="eyebrow"><FaQuestionCircle style={{ marginRight: 6 }} /> Frequently Asked</p>
        <h2>Got Questions? We Have Answers</h2>
        <p className="section-subtitle">
          Everything you need to know about FitTrack Pro hardware, shipping, compatibility, and health metrics.
        </p>
      </div>

      <div className="faq-container">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div className={`faq-card ${isOpen ? "open" : ""}`} key={idx}>
              <button
                type="button"
                className="faq-question-btn"
                onClick={() => toggleFaq(idx)}
                aria-expanded={isOpen}
              >
                <span className="faq-q-text">{faq.q}</span>
                <span className={`faq-arrow-icon ${isOpen ? "rotated" : ""}`}>
                  <FaChevronDown />
                </span>
              </button>
              {isOpen && (
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
