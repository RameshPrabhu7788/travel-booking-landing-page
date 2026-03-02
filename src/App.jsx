import { Routes, Route } from "react-router-dom"


import Navbar from "./components/Navbar"
import Footer from "./components/Footer"


import Home from "./pages/Home"

import Beaches from "./pages/categories/Beaches"
import Mountains from "./pages/categories/Mountains"
import Deserts from "./pages/categories/Deserts"
import Cities from "./pages/categories/Cities"
import Houseboats from "./pages/categories/Houseboats"
import Countryside from "./pages/categories/Countryside"
import Camping from "./pages/categories/Camping"
import Castles from "./pages/categories/Castles"
import Skiing from "./pages/categories/Skiing"
import Tropical from "./pages/categories/Tropical"

// newly added sections
import Stays from "./pages/Stays"
import Flights from "./pages/Flights"
import Packages from "./pages/Packages"
import Signup from "./pages/Signup"

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        
        <Route path="/" element={<Home />} />

        <Route path="/beaches" element={<Beaches />} />
        <Route path="/mountains" element={<Mountains />} />
        <Route path="/deserts" element={<Deserts />} />
        <Route path="/cities" element={<Cities />} />
        <Route path="/houseboats" element={<Houseboats />} />
        <Route path="/countryside" element={<Countryside />} />
        <Route path="/camping" element={<Camping />} />
        <Route path="/castles" element={<Castles />} />
        <Route path="/skiing" element={<Skiing />} />
        <Route path="/tropical" element={<Tropical />} />

        {/* additional pages for navbar links */}
        <Route path="/stays" element={<Stays />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

   
    </>
  )
}

export default App