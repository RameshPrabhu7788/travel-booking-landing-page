import { FaStar, FaHeart } from "react-icons/fa"
import { motion } from "framer-motion"
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
const houseboats = [
  {
    name: "Alleppey, Kerala",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1588413335653-0c6f64c5d0b5"
  },
  {
    name: "Kumarakom",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1609766418204-94aae9d3e6f7"
  },
  {
    name: "Dal Lake, Kashmir",
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2"
  },
  {
    name: "Ashtamudi Lake",
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1615838963657-3ed53a64fdf7"
  }
]

const Houseboats = () => {
  return (
    <div>
      <Hero/>
  
    <section className="px-16 py-20 bg-gray-50">
      <h2 className="text-2xl font-bold mb-10">
        Popular Houseboat Destinations
      </h2>

      <motion.div
        className="grid grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {houseboats.map(place => (
          <motion.div
            key={place.name}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative">
              <img
                src={place.img}
                alt={place.name}
                className="h-52 w-full object-cover"
              />
              <FaHeart className="absolute top-4 right-4 text-white text-xl cursor-pointer" />
            </div>

            <div className="p-5">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold">{place.name}</h3>
                <span className="flex items-center gap-1 text-sm">
                  <FaStar className="text-yellow-400" />
                  {place.rating}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-3">
                2 Days 1 Night
              </p>

              <ul className="text-xs text-gray-500 space-y-1 mb-4">
                <li>• Private houseboat</li>
                <li>• All meals included</li>
                <li>• Backwater cruise</li>
              </ul>

              <p className="font-bold text-lg">
                ₹32,800{" "}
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

export default Houseboats