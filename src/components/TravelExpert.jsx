import { motion } from "framer-motion"
import center from "../assets/center.png"
const TravelExpert = () => {
  return (
    <section className="px-16 pb-28">
      <motion.div
        className="relative h-72 rounded-2xl bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            `url(${center})`,
        }}
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Dark overlay */}
        <motion.div
          className="absolute inset-0 bg-black/60"
          initial={{ opacity: 0.8 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center px-16 text-white">
          
          {/* Heading */}
          <motion.h2
            className="text-3xl font-bold mb-2"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Plan your trip with travel expert
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-sm opacity-90 max-w-md"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our professional advisors can craft your perfect itinerary
          </motion.p>

          {/* CTA Button */}
          <motion.button
            className="mt-6 w-fit rounded-full bg-white px-6 py-2 text-sm font-semibold text-black"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}

export default TravelExpert