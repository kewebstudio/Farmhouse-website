import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background Image */}

      <img
        src={heroImage}
        alt="Luxury Farmhouse"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Premium Dark Overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/40" />

      {/* Content */}

      <div className="relative z-10 h-full flex items-center">

        <div className="max-w-7xl mx-auto px-5 md:px-6 w-full">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >

            {/* Tagline */}

            <span className="inline-block text-[#D4B06A] uppercase tracking-[5px] font-semibold text-xs md:text-sm mb-4 md:mb-5">
              Luxury • Nature • Comfort
            </span>

            {/* Heading */}

            <h1 className="heading-font text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[0.95]">
              Escape To
              <br />
              Paradise
            </h1>

            {/* Description */}

            <p className="text-[#F3F4F6] drop-shadow-md text-base md:text-xl mt-5 md:mt-6 max-w-2xl leading-relaxed">
              Discover a luxurious farmhouse retreat surrounded by
              nature, elegant interiors, lush gardens and unforgettable
              experiences designed for relaxation and celebration.
            </p>

            {/* Buttons */}

            <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10">

              <Link
                to="/booking"
                className="bg-[#7A9D32] hover:bg-[#6B8E23] text-white px-7 md:px-8 py-4 rounded-full font-medium transition duration-300 flex items-center justify-center gap-2 shadow-2xl"
              >
                Book Your Stay
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/gallery"
                className="bg-black/20 backdrop-blur-md border border-white/40 hover:bg-white/10 text-white px-7 md:px-8 py-4 rounded-full font-medium transition duration-300 flex items-center justify-center gap-2"
              >
                <PlayCircle size={18} />
                Explore Gallery
              </Link>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Scroll Indicator */}

      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20">

        <div className="w-7 h-12 border-2 border-white/80 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white rounded-full mt-2 animate-bounce" />
        </div>

      </div>

    </section>
  );
};

export default Hero;