import { motion } from "framer-motion";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Family Getaway",
      review:
        "Amazing farmhouse experience. Beautiful rooms, peaceful atmosphere and excellent hospitality.",
    },
    {
      name: "Priya Reddy",
      role: "Birthday Celebration",
      review:
        "Perfect venue for celebrations. Great ambience and memorable experience.",
    },
    {
      name: "Arjun Verma",
      role: "Weekend Retreat",
      review:
        "Clean rooms, beautiful gardens and a relaxing environment away from the city.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-16"
        >
          <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium text-sm">
            Testimonials
          </span>

          <h2 className="heading-font text-3xl md:text-6xl text-[#1B2F1B] mt-3 md:mt-4">
            What Our Guests Say
          </h2>

          <p className="max-w-2xl mx-auto mt-3 md:mt-5 text-gray-600 text-sm md:text-base">
            Experiences shared by our happy guests.
          </p>

        </motion.div>

        {/* Mobile Horizontal Scroll */}
        
        <div className="md:hidden flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="min-w-[280px] bg-white rounded-3xl p-5 shadow-lg snap-center"
            >
              <div className="flex gap-1 text-[#C7A96B] mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm mb-5">
                "{item.review}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#6B8E23] text-white flex items-center justify-center font-semibold">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-[#1B2F1B] text-sm">
                    {item.name}
                  </h4>

                  <p className="text-xs text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Desktop Grid */}

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="bg-white rounded-[30px] p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex gap-1 text-[#C7A96B] mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#6B8E23] text-white flex items-center justify-center font-semibold">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-[#1B2F1B]">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;