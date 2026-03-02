import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
  FaUmbrellaBeach,
  FaMountain,
  FaCity,
  FaCampground,
  FaSnowflake,
  FaTree,
  FaWater,
  FaFortAwesome,
  FaSun
} from "react-icons/fa"
import { GiDesert } from "react-icons/gi"

const categories = [
  { name: "Beaches", path: "/beaches", icon: <FaUmbrellaBeach /> },
  { name: "Deserts", path: "/deserts", icon: <GiDesert /> },
  { name: "Mountains", path: "/mountains", icon: <FaMountain /> },
  { name: "Iconic Cities", path: "/cities", icon: <FaCity /> },
  { name: "Houseboats", path: "/houseboats", icon: <FaWater /> },
  { name: "Countryside", path: "/countryside", icon: <FaTree /> },
  { name: "Camping", path: "/camping", icon: <FaCampground /> },
  { name: "Castles", path: "/castles", icon: <FaFortAwesome /> },
  { name: "Skiing", path: "/skiing", icon: <FaSnowflake /> },
  { name: "Tropical", path: "/tropical", icon: <FaSun /> },
]

// Parent stagger animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Child animation (fade + slide up)
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

const Categories = () => {
  const navigate = useNavigate()

  return (
    <section className="px-16 py-20 text-white overflow-hidden">
      
      {/* Heading Animation */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-xl font-semibold mb-12"
      >
        Top categories
      </motion.h2>

      <motion.div
        className="flex justify-between items-center opacity-80"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {categories.map((cat, index) => (
          <motion.div
            key={cat.name}
            variants={itemVariants}
            whileHover={{
              scale: 1.2,
              rotate: index % 2 === 0 ? 5 : -5,
            }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={() => navigate(cat.path)}
            className="flex flex-col items-center gap-3 cursor-pointer hover:opacity-100 transition"
          >
            {/* Different animation per icon */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5 + index * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-2xl"
            >
              {cat.icon}
            </motion.div>

            <span className="text-sm">{cat.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Categories