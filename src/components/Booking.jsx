import { motion } from "framer-motion";
import { CalendarDays, Users, Phone, Mail } from "lucide-react";

const Booking = () => {
  return (
    <section className="py-20 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="uppercase tracking-widest text-[#6B8E23] font-semibold">
              Reservations
            </span>

            <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-3 mb-6">
              Book Your Perfect Getaway
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              Whether it's a family vacation, birthday celebration,
              corporate gathering, pool party or weekend retreat,
              our farmhouse offers a memorable experience surrounded
              by nature and luxury.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <div className="bg-[#6B8E23]/10 p-3 rounded-xl text-[#6B8E23]">
                  <CalendarDays size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-[#1B2F1B]">
                    Flexible Booking
                  </h4>

                  <p className="text-gray-600 text-sm">
                    Day outings, overnight stays and event bookings.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#6B8E23]/10 p-3 rounded-xl text-[#6B8E23]">
                  <Users size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-[#1B2F1B]">
                    Group Friendly
                  </h4>

                  <p className="text-gray-600 text-sm">
                    Perfect for families, friends and celebrations.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#6B8E23]/10 p-3 rounded-xl text-[#6B8E23]">
                  <Phone size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-[#1B2F1B]">
                    Quick Confirmation
                  </h4>

                  <p className="text-gray-600 text-sm">
                    Fast response via phone or WhatsApp.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Form */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white rounded-[32px] shadow-2xl p-8 md:p-10"
          >
            <h3 className="heading-font text-3xl text-[#1B2F1B] mb-8">
              Reserve Your Stay
            </h3>

            <form className="space-y-5">

              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  type="date"
                  className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                />

                <input
                  type="date"
                  className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                />

              </div>

              <div>
                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                >
                  <option>Select Guests</option>
                  <option>1-5 Guests</option>
                  <option>6-10 Guests</option>
                  <option>11-20 Guests</option>
                  <option>20+ Guests</option>
                </select>
              </div>

              <div>
                <textarea
                  rows="4"
                  placeholder="Special Requests"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#6B8E23]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#6B8E23] hover:bg-[#58771d] text-white py-4 rounded-xl font-medium transition duration-300"
              >
                Request Booking
              </button>

            </form>

            <div className="mt-6 flex items-center gap-3 text-gray-500 text-sm">
              <Mail size={18} />
              Confirmation details will be shared after inquiry.
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Booking;