import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Flights = () => {
  return (
    <div>
      <Hero />
      <section className="px-16 py-20">
        <h2 className="text-2xl font-bold mb-10">Flights</h2>
        <p className="text-gray-600">Search and book flights to your favorite destinations.</p>
      </section>
      <Footer />
    </div>
  );
};

export default Flights;
