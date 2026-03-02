import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Signup = () => {
  return (
    <div>
      <Hero />
      <section className="px-16 py-20">
        <h2 className="text-2xl font-bold mb-10">Create an Account</h2>
        <p className="text-gray-600">Sign up to start planning your next adventure.</p>
      </section>
      <Footer />
    </div>
  );
};

export default Signup;
