import './App.css'
import Navbar from './Componets/Navbar'
import Features from './Componets/Features'
import Pricing from './Componets/Pricing'
import Footer from './Componets/Footer'
import Hero from './Componets/Hero'
import Showcase from './Componets/Showcase'
import Testimonials from './Componets/Testimonials'

const App = () => {
  return (
    <div className="App">
      <h3 className="app-title">FitTrack Smartwatch</h3>
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App
