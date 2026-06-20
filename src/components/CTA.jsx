import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px]"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B2F1B] via-[#284628] to-[#6B8E23]" />

          {/* Decorative circles */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/5" />

          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20">

            <div className="max-w-4xl">

              <span className="uppercase tracking-[4px] text-[#C7A96B] font-medium">
                Your Dream Escape Awaits
              </span>

              <h2 className="heading-font text-4xl md:text-6xl text-white mt-4 leading-tight">
                Experience Luxury,
                Nature & Unforgettable Memories
              </h2>

              <p className="text-gray-200 mt-6 max-w-2xl text-lg leading-relaxed">
                Whether it's a weekend getaway, family celebration,
                birthday party or corporate retreat, our farmhouse
                offers the perfect blend of comfort, elegance and nature.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">

                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 bg-[#C7A96B] hover:bg-[#b9985d] text-white px-8 py-4 rounded-full font-medium transition duration-300"
                >
                  Book Your Stay
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="tel:+919999999999"
                  className="inline-flex items-center gap-2 border border-white/40 hover:bg-white hover:text-[#1B2F1B] text-white px-8 py-4 rounded-full font-medium transition duration-300"
                >
                  <PhoneCall size={18} />
                  Call Now
                </a>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CTA;