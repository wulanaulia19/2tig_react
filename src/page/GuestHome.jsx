import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Products from "../components/Products";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function GuestHome() {
  return (
    <>
      <Navbar />
      <Hero />
      <Products />
      <About />
      <Testimonials />
      <Footer />
    </>
  );
}