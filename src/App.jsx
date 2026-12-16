import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Showcase from './components/Showcase'
import Framework from './components/Framework'
import Footer from './components/Footer'
import BookingForm from './components/BookingForm'

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const openBooking = () => setIsBookingOpen(true)

  return (
    <div className="min-h-screen bg-redlamp-darker">
      <Navbar onBook={openBooking} />
      <Hero onBook={openBooking} />
      <About />
      <Services />
      <Showcase />
      <Framework />
      <Footer />
      <BookingForm isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  )
}

export default App
