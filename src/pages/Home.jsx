import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Facilities from "../components/Facilities";
import About from "../components/About";
import GalleryPreview from "../components/GalleryPreview";
import Amenities from "../components/Amenities";
import Testimonials from "../components/Testimonials";
import Booking from "../components/Booking";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Facilities */}
      <Facilities />

      {/* About Preview */}
      <About />

      {/* Gallery Preview */}
      <GalleryPreview />

      {/* Amenities */}
      <Amenities />

      {/* Testimonials */}
      <Testimonials />

      {/* Booking Preview */}
      <Booking />

      {/* Call To Action */}
      <CTA />

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;