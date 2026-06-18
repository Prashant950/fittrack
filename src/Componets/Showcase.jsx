import heroImage from '../assets/hero.png'

const Showcase = () => {
  return (
    <section className="showcase" id="showcase">
      <div className="showcase-content">
        <p className="eyebrow">Built to move</p>
        <h2 className="showcase-title">A clear display with fitness tools ready at a glance</h2>
        <ul>
          <li>1.9-inch AMOLED Display</li>
          <li>Water Resistant</li>
          <li>Long Battery Life</li>
          <li>Heart Rate Monitoring</li>
          <li>Sleep Tracking</li>
          <li>Step Counter</li>
          <li>GPS Tracking</li>
          <li>Notifications</li>
        </ul>
        <a href="#features" className="showcase-button">Learn More</a>
      </div>
      <div className="showcase-image">
        <img src={heroImage} alt="FitTrack smartwatch display" />
      </div>
    </section>
  )
}

export default Showcase
