import { FaStar, FaHeart } from "react-icons/fa"
import { motion } from "framer-motion"
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
const deserts = [
  {
    name: "Sahara Desert",
    rating: 4.6,
    img: "https://indiaholidaymall.com/images/highlights/6-Top-Rajasthan-Tourist-Places.jpg"
  },
  {
    name: "Dubai Desert",
    rating: 4.8,
    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/c6/09/6d/sand-dunes.jpg?w=500&h=500&s=1"
  },
  {
    name: "Wadi Rum",
    rating: 4.7,
    img: "https://rajputanacabs.b-cdn.net/wp-content/uploads/2019/08/Desert-Camps-Sam-Sand-Dunes-RJ.jpg"
  },
  {
    name: "Atacama Desert",
    rating: 4.5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRx4frNfAB8iy1mqYRfmOAm6-b82U7zXjI-Q&s"
  }
]

const Deserts = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, rotateY: -90 },
    visible: {
      opacity: 1,
      rotateY: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div>
      <Hero/>
   
    <section className="px-16 py-20 bg-gray-50">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-10">
        Popular Desert Destinations
      </h2>

      {/* Cards Grid */}
      <motion.div
        className="grid grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {deserts.map(place => (
          <motion.div
            key={place.name}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
          >
            {/* Image */}
            <div className="relative">
              <img
                src={place.img}
                alt={place.name}
                className="h-52 w-full object-cover"
              />
              <FaHeart className="absolute top-4 right-4 text-white text-xl cursor-pointer" />
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold">{place.name}</h3>
                <span className="flex items-center gap-1 text-sm">
                  <FaStar className="text-yellow-400" />
                  {place.rating}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-3">
                3 Days 4 Nights
              </p>

              <div className="grid grid-cols-4 text-xs text-gray-500 mb-4">
                <span>✈ 2 Flights</span>
                <span>🏨 1 Hotel</span>
                <span>🚗 2 Transfers</span>
                <span>🎯 4 Activities</span>
              </div>

              <ul className="text-xs text-gray-500 space-y-1 mb-4">
                <li>• Camel safari experience</li>
                <li>• Desert camp stay</li>
                <li>• Sunset photography</li>
              </ul>

              <p className="font-bold text-lg">
                ₹76,450{" "}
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

export default Deserts