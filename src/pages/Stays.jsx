import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Stays = () => {
  return (
    <div>
      <Hero />
      <section className="px-16 py-20">
        <h2 className="text-2xl font-bold mb-10">Stays</h2>
        <p className="text-gray-600">Explore a curated list of accommodations around the world.</p>
      </section>
      <Footer />
    </div>
  );
};

export default Stays;
