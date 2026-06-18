const features = [
  'Heart Rate Monitoring',
  'Sleep Tracking',
  'Step Counter',
  'GPS Tracking',
  'Water Resistance',
  'Notifications',
  'Long Battery Life',
  'Customizable Watch Faces',
]

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <p className="eyebrow">Features</p>
        <h2>Everything your day needs</h2>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <div className="feature" key={feature}>
            <h3 className="feature-title">{feature}</h3>
            <p className="feature-description">
              Experience premium smartwatch technology designed for an active lifestyle.
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
