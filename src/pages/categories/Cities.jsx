import { FaStar, FaHeart } from "react-icons/fa"
import { motion } from "framer-motion"
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
const cities = [
  {
    name: "Paris, France",
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
  },
  {
    name: "New York, USA",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1549921296-3fd62c6c2e6f"
  },
  {
    name: "Dubai, UAE",
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1504274066651-8d31a536b11a"
  },
  {
    name: "Tokyo, Japan",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c"
  }
]

const Cities = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div>
      <Hero/>
   
    <section className="px-16 py-20 bg-gray-50">
      <h2 className="text-2xl font-bold mb-10">
        Popular City Destinations
      </h2>

      <motion.div
        className="grid grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {cities.map(city => (
          <motion.div
            key={city.name}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            variants={cardVariants}
            whileHover={{ scale: 1.05, rotateZ: 1 }}
          >
            <div className="relative">
              <img
                src={city.img}
                alt={city.name}
                className="h-52 w-full object-cover"
              />
              <FaHeart className="absolute top-4 right-4 text-white text-xl cursor-pointer" />
            </div>

            <div className="p-5">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold">{city.name}</h3>
                <span className="flex items-center gap-1 text-sm">
                  <FaStar className="text-yellow-400" />
                  {city.rating}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-3">
                4 Days 5 Nights
              </p>

              <ul className="text-xs text-gray-500 space-y-1 mb-4">
                <li>• City sightseeing</li>
                <li>• Local food tour</li>
                <li>• Shopping experience</li>
              </ul>

              <p className="font-bold text-lg">
                ₹95,500{" "}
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

export default Cities