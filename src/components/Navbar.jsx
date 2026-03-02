import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const logo = "trxvl."

const logoContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const logoLetter = {
  hidden: { opacity: 0, y: -20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { ease: "easeOut", duration: 0.5 },
  },
}

const menuContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.6,
    },
  },
}

const menuItem = {
  hidden: { opacity: 0, y: -15 },
  show: { opacity: 1, y: 0 },
}

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-16 py-6 flex justify-between items-center text-white">
      
      {/* Logo letter animation */}
      <motion.h1
        className="text-2xl font-extrabold tracking-wide flex"
        variants={logoContainer}
        initial="hidden"
        animate="show"
      >
        {logo.split("").map((char, i) => (
          <motion.span
            key={i}
            variants={logoLetter}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Menu */}
      <motion.ul
        className="flex gap-10 text-sm font-medium opacity-90"
        variants={menuContainer}
        initial="hidden"
        animate="show"
      >
        {/* label + path pairs so navbar items are actual links */}
        {[
          { label: "Home", to: "/" },
          { label: "Stays", to: "/stays" },
          { label: "Flights", to: "/flights" },
          { label: "Packages", to: "/packages" },
          { label: "Sign Up", to: "/signup" },
        ].map((item) => (
          <motion.li key={item.label} variants={menuItem}>
            <Link
              to={item.to}
              className="relative cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </nav>
  )
}

export default Navbar