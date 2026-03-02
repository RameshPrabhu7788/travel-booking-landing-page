import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Categories from '../components/Categories'

import Offers from '../components/Offers'
import PropertyTypes from '../components/PropertyTypes'
import TravelExpert from '../components/TravelExpert'
import Community from '../components/Community'
import AppDownload from '../components/AppDownload'
import Footer from '../components/Footer'
const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Offers />
      <PropertyTypes />
      <TravelExpert />
      <Community />
      <AppDownload />
      <Footer />
    </>
  )
}

export default Home