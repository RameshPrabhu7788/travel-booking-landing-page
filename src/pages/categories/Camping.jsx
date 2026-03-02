import { FaStar, FaHeart } from "react-icons/fa"
import { motion } from "framer-motion"
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
const camping = [
  {
    name: "Yosemite National Park",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    name: "Rishikesh Camps",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    name: "Sahara Desert Camp",
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1508610048659-a06b669e3321"
  },
  {
    name: "Spiti Valley",
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1500048993959-d6b10c9a7e41"
  }
]

const Camping = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.7, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div>
      <Hero/>
    <section className="px-16 py-20 bg-gray-50">
      <h2 className="text-2xl font-bold mb-10">
        Best Camping Experiences
      </h2>

      <motion.div
        className="grid grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {camping.map(place => (
          <motion.div
            key={place.name}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            variants={cardVariants}
            whileHover={{ rotate: 3 }}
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
                <li>• Tent stay</li>
                <li>• Bonfire night</li>
                <li>• Adventure activities</li>
              </ul>

              <p className="font-bold text-lg">
                ₹18,950{" "}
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

export default Camping