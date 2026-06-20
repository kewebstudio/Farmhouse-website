import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import room from "../assets/gallery/room.png";
import lawn from "../assets/gallery/lawn.png";
import garden from "../assets/gallery/garden.png";
import dining from "../assets/gallery/dining.png";

const GalleryPreview = () => {
  const galleryImages = [
    {
      image: room,
      title: "Luxury Rooms",
    },
    {
      image: lawn,
      title: "Beautiful Lawn",
    },
    {
      image: garden,
      title: "Garden Retreat",
    },
    {
      image: dining,
      title: "Dining Experience",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-14"
        >
          <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium text-sm">
            Gallery
          </span>

          <h2 className="heading-font text-3xl md:text-6xl text-[#1B2F1B] mt-3 md:mt-4">
            Discover Every Corner
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 mt-3 md:mt-5 text-sm md:text-base">
            Explore luxurious interiors and beautiful outdoor spaces.
          </p>
        </motion.div>

        {/* Grid */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">

          {galleryImages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-2xl md:rounded-[30px] relative shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-32 md:h-[320px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6">
                <h3 className="text-white text-sm md:text-2xl font-semibold">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Button */}

        <div className="flex justify-center mt-8 md:mt-14">

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 bg-[#6B8E23] hover:bg-[#56721d] text-white px-5 md:px-8 py-3 md:py-4 rounded-full transition duration-300 shadow-lg text-sm md:text-base"
          >
            View Full Gallery
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default GalleryPreview;