import { motion } from "framer-motion"
import traone from "../assets/traone.jpg"
import tratwo from "../assets/tratwo.jpg"
import trathree from "../assets/trathree.jpg"
import trafour from "../assets/trafour.jpg"

const communities = [
  {
    title: 'India',
    img: traone,
  },
  {
    title: 'Travel Talk',
    img: tratwo,
  },
  {
    title: 'Beach',
    img: trathree,
  },
  {
    title: 'Mountains',
    img: trafour,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const Community = () => {
  return (
    <section className="px-16 py-24 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl font-bold mb-10"
      >
        Connect with other travelers in our community
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-4 gap-8"
      >
        {communities.map((item) => (
          <motion.div
            key={item.title}
            variants={cardVariants}
            whileHover={{
              y: -10,
              scale: 1.05,
              boxShadow: "0px 20px 40px rgba(0,0,0,0.2)",
            }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Image Zoom Effect */}
            <div className="overflow-hidden">
              <motion.img
                src={item.img}
                className="h-40 w-full object-cover"
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className="p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-xs text-gray-500">Travel community</p>
              <p className="text-xs text-gray-400 mt-1">
                155,073 travelers
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Community