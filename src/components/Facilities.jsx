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

const facilities = [
  {
    icon: Waves,
    title: "Swimming Pool",
    description:
      "Relax in our crystal-clear pool surrounded by lush greenery.",
  },
  {
    icon: BedDouble,
    title: "Luxury Rooms",
    description:
      "Elegant rooms designed for comfort, privacy and relaxation.",
  },
  {
    icon: Trees,
    title: "Garden Area",
    description:
      "Beautiful landscaped gardens perfect for evening walks.",
  },
  {
    icon: UtensilsCrossed,
    title: "Dining Area",
    description:
      "Spacious dining experience for families and groups.",
  },
  {
    icon: Flame,
    title: "BBQ Corner",
    description:
      "Enjoy unforgettable BBQ nights with your loved ones.",
  },
  {
    icon: Sofa,
    title: "Lounge Area",
    description:
      "Stylish indoor lounge designed for relaxation and gatherings.",
  },
  {
    icon: PartyPopper,
    title: "Party Space",
    description:
      "Ideal venue for birthdays, celebrations and special events.",
  },
  {
    icon: Car,
    title: "Ample Parking",
    description:
      "Secure parking area with plenty of space for all guests.",
  },
];

const Facilities = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
            Premium Facilities
          </span>

          <h2 className="heading-font text-3xl md:text-6xl text-[#1B2F1B] mt-4">
            Everything You Need
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 mt-5 leading-relaxed text-sm md:text-base">
            Experience luxury, comfort and nature with world-class
            amenities designed to make every stay memorable.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">

          {facilities.map((facility, index) => {
            const Icon = facility.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="group bg-white rounded-3xl p-4 md:p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-2xl bg-[#6B8E23]/10 flex items-center justify-center text-[#6B8E23] group-hover:bg-[#6B8E23] group-hover:text-white transition-all duration-300">
                  <Icon size={24} />
                </div>

                <h3 className="text-sm md:text-xl font-semibold text-[#1B2F1B] mt-4 md:mt-6">
                  {facility.title}
                </h3>

                <p className="hidden md:block text-gray-600 mt-3 leading-relaxed text-sm">
                  {facility.description}
                </p>
              </motion.div>
            );
          })}

        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-20 bg-gradient-to-r from-[#1B2F1B] to-[#355124] rounded-[30px] p-6 md:p-14 text-center"
        >
          <h3 className="heading-font text-2xl md:text-5xl text-white">
            Luxury Meets Nature
          </h3>

          <p className="text-gray-200 max-w-2xl mx-auto mt-4 md:mt-5 text-sm md:text-base">
            From relaxing poolside experiences to memorable celebrations,
            every facility is designed to provide comfort, elegance and joy.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Facilities;