import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MoneyCounter from './components/MoneyCounter'
import Testimonials from './components/Testimonials'
import HowItWorks from './components/HowItWorks'
import Levels from './components/Levels'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-surface-light">
      <Navbar />
      <main>
        <Hero />
        <MoneyCounter />
        <Testimonials />
        <HowItWorks />
        <Levels />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}

export default App
