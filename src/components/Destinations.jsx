import { motion } from "framer-motion"
import { useState } from "react"
import one from "../assets/one.png"
import two from "../assets/two.png"
import three from "../assets/three.png"
import four from "../assets/four.png"
import five from "../assets/five.webp"
import six from "../assets/six.jpg"
const places = [
  {
    name: "Bali, Indonesia",
    img: one,
  },
  {
    name: "Kerry, Ireland",
    img: two,
  },
  {
    name: "Sydney, Australia",
    img: three,
  },
  {
    name: "Paris, France",
    img: four,
  },
  {
    name: "Kyoto, Japan",
    img: five,
  },
  {
    name: "Santorini, Greece",
    img: six,
  },
]

const Destinations = () => {
  return (
    <section className="px-16 pb-24 overflow-hidden">
      
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="text-2xl font-bold mb-12"
      >
        Top Vacation Destinations
      </motion.h2>

      {/* Infinite Scroll Wrapper */}
      <motion.div
        className="flex gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 25,
          ease: "linear",
          repeat: Infinity,
        }}
        whileHover={{ animationPlayState: "paused" }}
      >
        {/* Duplicate array for seamless loop */}
        {[...places, ...places].map((place, index) => (
          <TiltCard key={index} place={place} />
        ))}
      </motion.div>
    </section>
  )
}

export default Destinations

// 🔥 Tilt Card
const TiltCard = ({ place }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const rotateX = ((y - rect.height / 2) / rect.height) * 12
    const rotateY = ((x - rect.width / 2) / rect.width) * -12

    setRotate({ x: rotateX, y: rotateY })
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="relative min-w-[300px] h-80 rounded-3xl overflow-hidden shadow-xl cursor-pointer"
    >
      {/* Image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${place.img})` }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Shine */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Text */}
      <h3 className="absolute bottom-6 left-6 text-white font-semibold text-xl">
        {place.name}
      </h3>
    </motion.div>
  )
}