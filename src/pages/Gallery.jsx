import Navbar from "../components/Navbar";
import GallerySection from "../components/Gallery";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

import hero from "../assets/hero.png";

const Gallery = () => {
  return (
    <>
      <Navbar />

      {/* Hero Banner */}

      <section className="relative h-[60vh] flex items-center justify-center">

        <img
          src={hero}
          alt="Gallery"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center text-white px-4">

          <h1 className="heading-font text-5xl md:text-7xl">
            Our Gallery
          </h1>

          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Explore the beauty, comfort and elegance of our
            luxury farmhouse through stunning spaces and
            memorable experiences.
          </p>

        </div>

      </section>

      {/* Intro Section */}

      <section className="py-20 bg-white">

        <div className="max-w-4xl mx-auto text-center px-4">

          <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
            Explore
          </span>

          <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-4">
            Discover Every Corner
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            From elegant interiors and peaceful gardens to
            vibrant party spaces and luxurious lounges,
            every corner of our farmhouse is thoughtfully
            designed to create unforgettable experiences.
          </p>

        </div>

      </section>

      {/* Gallery Component */}

      <GallerySection />

      {/* CTA */}

      <CTA />

      {/* Footer */}

      <Footer />
    </>
  );
};

export default Gallery;