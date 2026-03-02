import { motion } from "framer-motion";
import phone from "../assets/phone.png";
import last from "../assets/last.png";
const AppDownload = () => {
  return (
    <section
      className="relative bg-cover h-130 bg-center py-24 overflow-hidden"
      style={{
        backgroundImage:
          `url(${last})`,
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative px-16 grid grid-cols-2 gap-16 items-center text-white">
        
        {/* Left Image Animation */}
        <motion.img
          src={phone}
          className="w-72"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        {/* Right Content Animation */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Your all-in-one travel app.
          </h2>

          <p className="text-sm opacity-90 mb-6">
            Book flights, hotels, trains & rental cars anywhere in the world
            in seconds. Real-time flight updates, travel info, exclusive deals
            & 30% more Trip Coins.
          </p>

          <div className="flex gap-6 mb-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 px-5 py-2 rounded-full text-sm"
            >
              Mobile
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 px-5 py-2 rounded-full text-sm"
            >
              Email
            </motion.button>
          </div>

          <div className="flex w-100 rounded-full  bg-white/40 gap-4 mb-8">
            <input
              type="text"
              placeholder="+91 Mobile number"
              className="px-5 py-3 rounded-full text-white  outline-none w-64"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-sky-600 px-6 py-3  mt-2 mb-2 w-30 rounded-full font-medium"
            >
              Search
            </motion.button>
          </div>

          <div className="flex gap-4">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              className="h-12 cursor-pointer"
            />
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              className="h-12 cursor-pointer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppDownload;