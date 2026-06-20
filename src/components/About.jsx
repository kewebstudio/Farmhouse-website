import { motion } from "framer-motion";
import { Trees, Waves, UtensilsCrossed, Car } from "lucide-react";

import hero from "../assets/hero.png";
import garden from "../assets/gallery/garden.png";
import lounge from "../assets/gallery/lounge.png";

const About = () => {
  const features = [
    {
      icon: <Waves size={24} />,
      title: "Luxury Pool",
      desc: "Relax and unwind in our beautiful pool area.",
    },
    {
      icon: <Trees size={24} />,
      title: "Nature Views",
      desc: "Lush greenery and peaceful surroundings.",
    },
    {
      icon: <UtensilsCrossed size={24} />,
      title: "Dining & BBQ",
      desc: "Perfect spaces for meals and gatherings.",
    },
    {
      icon: <Car size={24} />,
      title: "Parking",
      desc: "Spacious and secure parking area.",
    },
  ];

  return (
    <section className="bg-[#F8F6F0] py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <p className="text-[#6B8E23] font-semibold tracking-[3px] uppercase mb-3 text-sm">
            About Us
          </p>

          <h2 className="heading-font text-3xl md:text-6xl text-[#1B2F1B] font-bold">
            A Perfect Escape Into Nature
          </h2>

          <p className="max-w-3xl mx-auto mt-4 md:mt-6 text-gray-600 leading-relaxed text-sm md:text-base">
            Experience a unique blend of luxury, comfort and natural beauty.
            Our farmhouse offers spacious accommodations, lush gardens and
            unforgettable experiences for families and celebrations.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-10 md:gap-14 items-center">

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={hero}
              alt="Farmhouse"
              className="rounded-3xl shadow-2xl w-full h-[280px] md:h-[550px] object-cover"
            />

            <img
              src={garden}
              alt="Garden"
              className="absolute -bottom-6 left-4 w-32 h-24 md:w-52 md:h-40 object-cover rounded-2xl border-4 border-white shadow-xl hidden md:block"
            />

            <img
              src={lounge}
              alt="Lounge"
              className="absolute top-10 -right-6 w-32 h-24 md:w-48 md:h-36 object-cover rounded-2xl border-4 border-white shadow-xl hidden md:block"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="heading-font text-2xl md:text-5xl text-[#1B2F1B] mb-4 md:mb-6">
              Luxury Farm Stay Designed For Comfort
            </h3>

            <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 text-sm md:text-base">
              Whether you're planning a family getaway, birthday celebration,
              corporate retreat or a peaceful weekend escape, our farmhouse
              provides everything needed for a memorable stay.
            </p>

            <p className="text-gray-600 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              Elegant interiors, beautiful outdoor spaces, landscaped gardens
              and relaxing lounge areas create unforgettable experiences.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 md:gap-5">

              {features.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 md:p-5 shadow-lg hover:shadow-xl transition duration-300"
                >
                  <div className="text-[#6B8E23] mb-2">
                    {item.icon}
                  </div>

                  <h4 className="font-semibold text-[#1B2F1B] text-sm md:text-base mb-1">
                    {item.title}
                  </h4>

                  <p className="hidden md:block text-sm text-gray-600">
                    {item.desc}
                  </p>
                </div>
              ))}

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-10 text-center">

              <div>
                <h4 className="text-2xl md:text-4xl font-bold text-[#6B8E23]">
                  10+
                </h4>

                <p className="text-gray-600 text-xs md:text-sm">
                  Amenities
                </p>
              </div>

              <div>
                <h4 className="text-2xl md:text-4xl font-bold text-[#6B8E23]">
                  500+
                </h4>

                <p className="text-gray-600 text-xs md:text-sm">
                  Guests
                </p>
              </div>

              <div>
                <h4 className="text-2xl md:text-4xl font-bold text-[#6B8E23]">
                  24/7
                </h4>

                <p className="text-gray-600 text-xs md:text-sm">
                  Support
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;