import { motion } from "framer-motion";
import {
  Waves,
  BedDouble,
  Trees,
  UtensilsCrossed,
  Flame,
  Car,
  Sofa,
  PartyPopper,
} from "lucide-react";

const Amenities = () => {
  const amenities = [
    {
      icon: <Waves size={24} />,
      title: "Pool",
    },
    {
      icon: <BedDouble size={24} />,
      title: "Rooms",
    },
    {
      icon: <Trees size={24} />,
      title: "Garden",
    },
    {
      icon: <UtensilsCrossed size={24} />,
      title: "Dining",
    },
    {
      icon: <Flame size={24} />,
      title: "BBQ",
    },
    {
      icon: <Sofa size={24} />,
      title: "Lounge",
    },
    {
      icon: <PartyPopper size={24} />,
      title: "Events",
    },
    {
      icon: <Car size={24} />,
      title: "Parking",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-16"
        >
          <span className="text-[#6B8E23] uppercase tracking-widest font-semibold text-sm">
            Amenities
          </span>

          <h2 className="heading-font text-3xl md:text-6xl text-[#1B2F1B] mt-3 mb-4">
            Everything You Need
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base">
            Premium facilities designed for comfort and relaxation.
          </p>
        </motion.div>

        {/* Amenities Grid */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">

          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="group bg-[#F8F6F0] rounded-3xl p-4 md:p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 mx-auto flex items-center justify-center rounded-2xl bg-[#6B8E23]/10 text-[#6B8E23] mb-3 md:mb-6 group-hover:bg-[#6B8E23] group-hover:text-white transition">
                {item.icon}
              </div>

              <h3 className="text-sm md:text-xl font-semibold text-[#1B2F1B]">
                {item.title}
              </h3>
            </motion.div>
          ))}

        </div>

        {/* Bottom Banner */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-10 md:mt-20 bg-gradient-to-r from-[#1B2F1B] to-[#355124] rounded-[24px] md:rounded-[32px] p-6 md:p-14 text-center text-white"
        >
          <h3 className="heading-font text-2xl md:text-5xl mb-3 md:mb-4">
            Luxury Meets Nature
          </h3>

          <p className="max-w-2xl mx-auto text-gray-200 mb-5 md:mb-8 text-sm md:text-base">
            Discover the perfect combination of comfort,
            elegance and unforgettable experiences.
          </p>

          <button className="bg-[#C7A96B] hover:bg-[#b59452] transition px-6 md:px-8 py-3 rounded-full font-medium text-sm md:text-base">
            Book Your Stay
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Amenities;