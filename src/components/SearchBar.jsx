import { motion, useMotionValue, useTransform } from "framer-motion"

const SearchBar = () => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const btnX = useTransform(x, [-50, 50], [-6, 6])
  const btnY = useTransform(y, [-50, 50], [-6, 6])

  return (
    <motion.div
      className="backdrop-blur-md bg-white/70 rounded-full flex items-center px-8 py-5 w-full max-w-6xl shadow-xl text-gray-700"
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      animate={{ y: [0, -4, 0] }}
      
    >
      {/* Search input */}
      <input
        type="text"
        placeholder="Search destinations, hotels"
        className="flex-1 bg-transparent outline-none text-sm focus:placeholder:text-gray-400"
      />

      {/* Dates */}
      <input type="date" className="bg-transparent outline-none px-6 text-sm" />
      <input type="date" className="bg-transparent outline-none px-6 text-sm" />

      {/* Guests */}
      <span className="px-6 text-sm">1 room, 2 adults</span>

      {/* Magnetic Button */}
      <motion.button
        className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-medium shadow-lg"
        style={{ x: btnX, y: btnY }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          x.set(e.clientX - rect.left - rect.width / 2)
          y.set(e.clientY - rect.top - rect.height / 2)
        }}
        onMouseLeave={() => {
          x.set(0)
          y.set(0)
        }}
        whileTap={{ scale: 0.95 }}
      >
        Search
      </motion.button>
    </motion.div>
  )
}

export default SearchBar