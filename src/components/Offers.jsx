import { motion } from "framer-motion"
import twoone from "../assets/twoone.png"
import twotwo from "../assets/twotwo.png"
const offers = [
  {
    title: "Huge savings on flight with trxvl.",
    subtitle: "Domestic Flights",
    desc: "Book domestic flights starting @ just ₹1459",
    img: twoone,
  },
  {
    title: "Enjoy upto 20% off on International Hotels",
    subtitle: "International Hotels",
    desc: "Make the most of this deal by booking with trxvl.",
    img: twotwo,
  },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
}

const card = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
}

const Offers = () => {
  return (
    <section className="px-16 py-20 bg-gray-50">
      {/* Title */}
      <motion.h2
        className="text-2xl font-bold mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Offers
      </motion.h2>

      {/* Cards */}
      <motion.div
        className="grid grid-cols-2 gap-8"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {offers.map((offer, i) => (
          <motion.div
            key={i}
            variants={card}
            whileHover={{ y: -10 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex p-6 gap-6"
          >
            {/* Image */}
            <motion.img
              src={offer.img}
              className="w-40 h-28 rounded-xl object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
            />

            {/* Content */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs text-gray-500">{offer.subtitle}</p>
                <h3 className="font-semibold text-lg mt-1">
                  {offer.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {offer.desc}
                </p>
              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white text-sm px-5 py-2 rounded-full w-fit mt-4 shadow-md"
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Offers