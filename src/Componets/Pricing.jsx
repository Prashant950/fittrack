const plans = [
  { title: 'Student Plan', price: '$4.99', features: ['Basic tracking', 'Sleep insights', 'Phone notifications'] },
  { title: 'Basic Plan', price: '$9.99', features: ['Daily activity tracking', 'Sleep score', 'Phone notifications'] },
  { title: 'Seasonal Plan', price: '$14.99', features: ['Limited-time features', 'Exclusive watch faces', 'Seasonal challenges'] },
  { title: 'Pro Plan', price: '$19.99', features: ['Heart rate insights', 'GPS tracking', 'Workout history'] },
  { title: 'Premium Plan', price: '$29.99', features: ['Advanced analytics', 'Long battery mode', 'Priority support'] },
  { title: 'Enterprise Plan', price: '$49.99', features: ['Team dashboards', 'Device management', 'Bulk support'] },
  { title: 'Business Plan', price: '$79.99', features: ['Employee wellness program', 'Corporate discounts', 'Custom reporting'] },
  { title: 'Custom Plan', price: 'Contact Us', features: ['Custom setup', 'Dedicated support', 'Flexible device plans'] },
]

const Pricing = () => {
  return (
    <section className="pricing" id="pricing">
      <div className="section-heading">
        <p className="eyebrow">Pricing</p>
        <h2>Choose your FitTrack plan</h2>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <div className="pricing-card" key={plan.title}>
            <h3 className="pricing-title">{plan.title}</h3>
            <p className="pricing-price">{plan.price}</p>
            <ul className="pricing-features">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pricing
