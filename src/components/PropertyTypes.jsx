import { motion, useMotionValue, useTransform } from "framer-motion"
import fourone from "../assets/fourone.png"
import fourtwo from "../assets/fourtwo.png"
import fourthree from "../assets/fourthree.png"
import fourfour from "../assets/fourfour.png"
const properties = [
  { name: "Hotels", img: fourone },
  { name: "Apartments", img: fourtwo },
  { name: "Resorts", img: fourthree },
  { name: "Villas", img: fourfour },
]

const PropertyCard = ({ name, img }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-50, 50], [10, -10])
  const rotateY = useTransform(x, [-50, 50], [-10, 10])

  return (
    <motion.div
      className="relative h-52 rounded-2xl overflow-hidden cursor-pointer bg-black"
      style={{ rotateX, rotateY }}
      initial={{ opacity: 0, y: 60, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - rect.left - rect.width / 2)
        y.set(e.clientY - rect.top - rect.height / 2)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {/* Image reveal */}
      <motion.img
        src={img}
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.2 }}
        whileHover={{ scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Text */}
      <motion.span
        className="absolute bottom-5 left-5 text-white text-lg font-semibold"
        initial={{ opacity: 0, y: 15 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {name}
      </motion.span>
    </motion.div>
  )
}

const PropertyTypes = () => {
  return (
    <section className="px-16 pb-20">
      <motion.h2
        className="text-2xl font-bold mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Browse by property type
      </motion.h2>

      <div className="grid grid-cols-4 gap-6 perspective-[1000px]">
        {properties.map((p) => (
          <PropertyCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  )
}

export default PropertyTypes