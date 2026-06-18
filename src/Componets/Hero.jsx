import heroImage from '../assets/hero.png'

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="eyebrow">Smart fitness, always on</p>
        <h1 className="hero-title">FitTrack Smartwatch</h1>
        <p className="hero-description">
          Track workouts, sleep, heart rate, GPS routes, and notifications from one lightweight watch built for everyday movement.
        </p>
        <div className="hero-actions">
          <a href="#pricing" className="hero-button">Buy Now</a>
          <a href="#features" className="secondary-link">Explore Features</a>
        </div>
      </div>
      <div className="hero-image">
        <img src={heroImage} alt="FitTrack smartwatch" />
      </div>
    </section>
  )
}

export default Hero
