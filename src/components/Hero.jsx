import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import Categories from "./Categories"
import SearchBar from "./SearchBar"
import Destinations from "./Destinations"
const sentence = "The whole world awaits."

const images = [
  "https://static.vecteezy.com/system/resources/thumbnails/056/959/504/small/serene-waterfall-cascading-into-lush-green-rice-terraces-valley-surrounded-by-majestic-mountains-breathtaking-landscape-free-photo.jpeg",
  "https://staging-tashi-marketplace.s3-us-west-2.amazonaws.com/cms/blog_content-1659961810228.jpeg",
  "https://blog-content.ixigo.com/wp-content/uploads/2019/06/5-places-to-visit-in-August.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4XiGpXyxGej9u3rZvUKeTp1C2DqbfnIPdQ&s",
  "https://assets.cntraveller.in/photos/681c4e9f42413ac8428fd6ae/master/w_1024%2Cc_limit/GettyImages-1469499149.jpg"
]

// Container controls stagger
const container = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
}

// Each letter animation
const letter = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
}

const Hero = () => {
  const [index, setIndex] = useState(0)

  // Auto background change
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 5000) // 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-full overflow-hidden">
      
      {/* Animated Background */}
      <AnimatePresence>
        <motion.div
          key={index}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${images[index]})` }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/20" />

      {/* Content */}
      <div className="relative z-10 px-16 pt-40 text-white">
        
        {/* Letter Animated Heading */}
        <motion.h1
          className="text-[64px] font-extrabold leading-[1.1] tracking-tight flex flex-wrap"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {sentence.split("").map((char, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Search + Categories */}
        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.2 }}
        >
          <SearchBar />
          <Categories />
          <Destinations />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero