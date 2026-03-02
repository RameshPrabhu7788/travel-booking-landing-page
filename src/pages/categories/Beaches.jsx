import { FaStar, FaHeart } from "react-icons/fa"
import { motion } from "framer-motion"
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
const beaches = [
  {
    name: "Bali, Indonesia",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    name: "Maldives",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
  },
  {
    name: "Phuket, Thailand",
    rating: 4.6,
    img: "https://www.easemytrip.com/travel/img/beach-destinations-in-india-lakshadweep-islands.jpg"
  },
  {
    name: "Santorini, Greece",
    rating: 4.8,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFOAvOLstt3WEcToYxMuiT141qelwIwXaSrA&s"
  }
]

const Beaches = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
      <div>
      <Hero/>
    <section className="px-16 py-20">
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-10">
        Popular Beach Destinations
      </h2>

      {/* Cards Grid */}
      <motion.div
        className="grid grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {beaches.map(place => (
          <motion.div
            key={place.name}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Image */}
            <div className="relative">
              <img
                src={place.img}
                alt={place.name}
                className="h-48 w-full object-cover"
              />
              <FaHeart className="absolute top-4 right-4 text-white text-xl cursor-pointer" />
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{place.name}</h3>
                <span className="flex items-center gap-1 text-sm">
                  <FaStar className="text-yellow-400" />
                  {place.rating}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-3">
                3 Days 4 Nights
              </p>

              <ul className="text-xs text-gray-500 space-y-1 mb-4">
                <li>• 2 Flights</li>
                <li>• 1 Hotel</li>
                <li>• 2 Transfers</li>
                <li>• 4 Activities</li>
              </ul>

              <p className="font-bold text-lg">
                ₹88,952{" "}
                <span className="text-xs font-normal text-gray-500">
                  per person
                </span>
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
      <Footer />
      </div>
  )
}

export default Beaches