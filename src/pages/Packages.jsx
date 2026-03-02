import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Packages = () => {
  return (
    <div>
      <Hero />
      <section className="px-16 py-20">
        <h2 className="text-2xl font-bold mb-10">Packages</h2>
        <p className="text-gray-600">Discover vacation packages tailored to your needs.</p>
      </section>
      <Footer />
    </div>
  );
};

export default Packages;
