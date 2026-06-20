import { useState } from "react";
import { motion } from "framer-motion";

import room from "../assets/gallery/room.png";
import kitchen from "../assets/gallery/kitchen.png";
import lawn from "../assets/gallery/lawn.png";
import garden from "../assets/gallery/garden.png";
import lounge from "../assets/gallery/lounge.png";
import dining from "../assets/gallery/dining.png";
import bbq from "../assets/gallery/bbq.png"
import parking from "../assets/gallery/parking.png";
import party from "../assets/gallery/party.png";
import night from "../assets/gallery/night.png";

const Gallery = () => {
  const [active, setActive] = useState("All");

  const images = [
    {
      image: room,
      category: "Rooms",
      title: "Luxury Bedroom",
    },
    {
      image: garden,
      category: "Garden",
      title: "Garden Area",
    },
    {
      image: lounge,
      category: "Lounge",
      title: "Lounge Space",
    },
    {
      image: kitchen,
      category: "Kitchen",
      title: "Luxury Kitchen",
    },
    {
      image: lawn,
      category: "Lawn",
      title: "Lawn Area",
    },
    {
      image: dining,
      category: "Dining",
      title: "Dining Experience",
    },
    {
      image: bbq,
      category: "Dining",
      title: "Signature BBQ Experience",
    },
    {
      image: parking,
      category: "Parking",
      title: "Parking Area",
    },
    {
      image: party,
      category: "Events",
      title: "Party Venue",
    },
    {
      image: night,
      category: "Night",
      title: "Night View",
    },
  ];

  const categories = [
    "All",
    "Rooms",
    "Garden",
    "Lounge",
    "Kitchen",
    "Lawn",
    "Dining",
    "Parking",
    "Events",
    "Night",
  ];

  const filtered =
    active === "All"
      ? images
      : images.filter((item) => item.category === active);

  return (
    <section className="py-16 md:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}

        <div className="text-center mb-10 md:mb-14">

          <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium text-sm">
            Gallery
          </span>

          <h2 className="heading-font text-3xl md:text-6xl text-[#1B2F1B] mt-3 md:mt-4">
            Explore Our Farmhouse
          </h2>

          <p className="max-w-2xl mx-auto mt-4 md:mt-5 text-gray-600 text-sm md:text-base">
            Discover luxury spaces, beautiful gardens,
            relaxing lounges and memorable experiences.
          </p>

        </div>

        {/* Filters */}

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12">

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-3 md:px-5 py-2 text-xs md:text-sm rounded-full transition-all duration-300 ${
                active === item
                  ? "bg-[#6B8E23] text-white"
                  : "bg-white text-[#1B2F1B] hover:bg-[#6B8E23] hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Gallery Grid */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {filtered.map((item, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl shadow-lg bg-white"
            >
              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-36 md:h-72 object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-3 md:p-5">

                <span className="text-xs md:text-sm text-[#6B8E23]">
                  {item.category}
                </span>

                <h3 className="text-sm md:text-xl font-semibold text-[#1B2F1B] mt-1 md:mt-2">
                  {item.title}
                </h3>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Gallery;