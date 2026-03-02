import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa"
import { motion } from "framer-motion"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

const Footer = () => {
  return (
    <motion.footer
      className="bg-black text-gray-400"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={container}
    >
      {/* Top Section */}
      <div className="px-16 py-16 grid grid-cols-5 gap-12 border-b border-white/10">

        {/* Brand */}
        <motion.div variants={item}>
          <h3 className="text-white text-2xl font-bold mb-4">Trxvl.</h3>
          <p className="text-sm leading-relaxed">
            Your trusted travel partner for flights, hotels and unforgettable journeys.
          </p>
        </motion.div>

        {/* Company */}
        <motion.div variants={item}>
          <h4 className="text-white mb-4 font-semibold">Company</h4>
          <ul className="space-y-3 text-sm">
            {["About", "Careers", "Press"].map((text) => (
              <li
                key={text}
                className="hover:text-white cursor-pointer transition-colors duration-200"
              >
                {text}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Explore */}
        <motion.div variants={item}>
          <h4 className="text-white mb-4 font-semibold">Explore</h4>
          <ul className="space-y-3 text-sm">
            {["Destinations", "Hotels", "Flights"].map((text) => (
              <li
                key={text}
                className="hover:text-white cursor-pointer transition-colors duration-200"
              >
                {text}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Support */}
        <motion.div variants={item}>
          <h4 className="text-white mb-4 font-semibold">Support</h4>
          <ul className="space-y-3 text-sm">
            {["Help Center", "Safety", "Contact"].map((text) => (
              <li
                key={text}
                className="hover:text-white cursor-pointer transition-colors duration-200"
              >
                {text}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div variants={item}>
          <h4 className="text-white mb-4 font-semibold">Follow Us</h4>
          <div className="flex gap-4 text-lg">
            {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="cursor-pointer hover:text-white"
              >
                <Icon />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Bottom Bar */}
      <motion.div
        variants={item}
        className="py-6 text-center text-xs text-gray-500"
      >
        © 2026 Trxvl. All rights reserved.
      </motion.div>
    </motion.footer>
  )
}

export default Footer