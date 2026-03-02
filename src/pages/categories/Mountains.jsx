import {
  FaStar,
  FaHeart,
  FaPlane,
  FaHotel,
  FaCar,
  FaHiking
} from "react-icons/fa";
import { motion } from "framer-motion";
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
const mountains = [
  {
    name: "Swiss Alps",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    name: "Hallstatt",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1500048993959-d6b10c9a7e41"
  },
  {
    name: "Faroe Island",
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    name: "Innsbruck",
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1508610048659-a06b669e3321"
  }
];

const allInclusive = [
  {
    name: "Val di Funes",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    name: "Ushuaia",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    name: "Berchtesgaden",
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1508610048659-a06b669e3321"
  },
  {
    name: "Fussen",
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1500048993959-d6b10c9a7e41"
  }
];

const honeymoon = [
  {
    name: "Mauritius",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    name: "Havelock",
    rating: 4.9,
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  },
  {
    name: "Whitsunday Islands",
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
  },
  {
    name: "Maldives",
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1493558103817-58b2924bce98"
  }
];

const Card = ({ place }) => (
  
  <motion.div 
    className="bg-white rounded-2xl shadow-lg overflow-hidden"
    whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)" }}
    transition={{ duration: 0.3 }}
  >

    <div className="relative">
      <img
        src={place.img}
        alt={place.name}
        className="h-48 w-full object-cover"
      />
      <FaHeart className="absolute top-4 right-4 text-white text-lg" />
    </div>

    <div className="p-5">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{place.name}</h3>
        <span className="flex items-center gap-1 text-sm">
          <FaStar className="text-yellow-400" />
          {place.rating}
        </span>
      </div>

      <p className="text-xs text-gray-500 mb-4">3 Days 4 Nights</p>

      <div className="grid grid-cols-4 text-gray-500 text-xs mb-4">
        <div className="flex flex-col items-center gap-1">
          <FaPlane /> 2 Flights
        </div>
        <div className="flex flex-col items-center gap-1">
          <FaHotel /> 1 Hotel
        </div>
        <div className="flex flex-col items-center gap-1">
          <FaCar /> 2 Transfers
        </div>
        <div className="flex flex-col items-center gap-1">
          <FaHiking /> 4 Activities
        </div>
      </div>

      <ul className="text-xs text-gray-500 space-y-1 mb-4">
        <li>• Tour combo with return airport transfer</li>
        <li>• City Tour</li>
        <li>• Curious Corner</li>
      </ul>

      <div className="flex items-end gap-2">
        <span className="line-through text-xs text-gray-400">₹98,952</span>
        <span className="font-bold text-lg">₹88,952</span>
        <span className="text-xs text-gray-500">per person</span>
      </div>
    </div>
    </motion.div>
);

const Mountains = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div>
      <Hero
        title="Mountains"
        description="Discover the world's most breathtaking mountain destinations, from the majestic peaks of the Swiss Alps to the serene beauty of the Himalayas. Whether you're seeking adventure, tranquility, or a romantic getaway, our curated selection of mountain getaways offers something for every traveler. Explore our top picks for mountain vacations and start planning your next unforgettable escape today!"
        img="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
      />
    
    <section className="px-16 py-20 bg-white">
      
      <h2 className="text-2xl font-bold mb-10">
        Popular Mountain Destinations
      </h2>

      {/* TOP CARDS */}
      <motion.div
        className="grid grid-cols-4 gap-8 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {mountains.map(place => (
          <Card key={place.name} place={place} />
        ))}
      </motion.div>

      {/* ALL INCLUSIVE */}
      <h2 className="text-2xl font-bold mb-10">
        All Inclusive Packages!
      </h2>
      <motion.div
        className="grid grid-cols-4 gap-8 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {allInclusive.map(place => (
          <Card key={place.name} place={place} />
        ))}
      </motion.div>

      {/* HONEYMOON */}
      <h2 className="text-2xl font-bold mb-10">
        Honeymoon Freebies Special
      </h2>
      <motion.div
        className="grid grid-cols-4 gap-8 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {honeymoon.map(place => (
          <Card key={place.name} place={place} />
        ))}
      </motion.div>

      {/* RECENTLY VIEWED */}
      <h2 className="text-xl font-bold mb-8">Recently Viewed</h2>

      <div className="grid grid-cols-3 gap-8">
        {/* CARD 1 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1500048993959-d6b10c9a7e41"
              className="h-48 w-full object-cover"
            />
            <FaHeart className="absolute top-4 right-4 text-white text-lg" />
          </div>
          <div className="p-5">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Hallstatt</h3>
              <span className="flex items-center gap-1 text-sm">
                <FaStar className="text-yellow-400" /> 4.9
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-4">3 Days 4 Nights</p>

            <div className="grid grid-cols-4 text-xs text-gray-500 mb-4">
              <FaPlane /> <FaHotel /> <FaCar /> <FaHiking />
            </div>

            <div className="flex items-end gap-2">
              <span className="line-through text-xs text-gray-400">
                ₹98,952
              </span>
              <span className="font-bold text-lg">₹88,952</span>
              <span className="text-xs text-gray-500">per person</span>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1508610048659-a06b669e3321"
              className="h-48 w-full object-cover"
            />
            <FaHeart className="absolute top-4 right-4 text-white text-lg" />
          </div>
          <div className="p-5">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Innsbruck</h3>
              <span className="flex items-center gap-1 text-sm">
                <FaStar className="text-yellow-400" /> 4.9
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-4">3 Days 4 Nights</p>
            <div className="flex items-end gap-2">
              <span className="line-through text-xs text-gray-400">
                ₹98,952
              </span>
              <span className="font-bold text-lg">₹88,952</span>
              <span className="text-xs text-gray-500">per person</span>
            </div>
          </div>
        </div>

        {/* OFFER CARD */}
        <div className="rounded-2xl overflow-hidden text-white bg-gradient-to-b from-blue-400 to-blue-700 p-6 flex flex-col justify-end">
          <h3 className="text-xl font-bold mb-2">Summer Bonanza!</h3>
          <p className="text-sm mb-2">Enjoy comfortable transfers in shared coaches</p>
          <p className="text-sm mb-2">Choose from 5 flights per week</p>
          <p className="text-sm">Get a free Rapid Antigen Test on selected hotels</p>
        </div>
      </div>
        
    </section>
    <Footer />
    </div>
  );
};

export default Mountains;
