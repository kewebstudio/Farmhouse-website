import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import hero from "../assets/hero.png";
import bookingImage from "../assets/gallery/lounge.png";

import {
  CalendarDays,
  Users,
  Phone,
  Mail,
  Clock,
  MapPin,
} from "lucide-react";

const Booking = () => {
  return (
    <>
      <Navbar />

      {/* Hero Banner */}

      <section className="relative h-[60vh] flex items-center justify-center">

        <img
          src={hero}
          alt="Booking"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center text-white px-4">

          <h1 className="heading-font text-5xl md:text-7xl">
            Book Your Stay
          </h1>

          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Reserve your perfect farmhouse getaway and create
            unforgettable memories with family and friends.
          </p>

        </div>

      </section>

      {/* Booking Section */}

      <section className="py-24 bg-[#F8F6F0]">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left Side */}

            <div>

              <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
                Reservation
              </span>

              <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-4 mb-6">
                Plan Your Perfect Escape
              </h2>

              <p className="text-gray-600 leading-relaxed mb-8">
                Whether it's a family vacation, birthday celebration,
                corporate gathering or weekend retreat, our farmhouse
                offers the perfect blend of luxury and nature.
              </p>

              <img
                src={bookingImage}
                alt="Farmhouse Booking"
                className="rounded-[30px] shadow-xl"
              />

              {/* Features */}

              <div className="grid sm:grid-cols-2 gap-5 mt-8">

                <div className="flex gap-3">
                  <CalendarDays className="text-[#6B8E23]" />
                  <span>Flexible Dates</span>
                </div>

                <div className="flex gap-3">
                  <Users className="text-[#6B8E23]" />
                  <span>Group Friendly</span>
                </div>

                <div className="flex gap-3">
                  <Clock className="text-[#6B8E23]" />
                  <span>Quick Confirmation</span>
                </div>

                <div className="flex gap-3">
                  <Phone className="text-[#6B8E23]" />
                  <span>24/7 Support</span>
                </div>

              </div>

            </div>

            {/* Right Side Form */}

            <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-2xl">

              <h3 className="text-3xl font-semibold text-[#1B2F1B] mb-8">
                Reservation Form
              </h3>

              <form className="space-y-5">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                />

                <div className="grid md:grid-cols-2 gap-4">

                  <input
                    type="date"
                    className="border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                  />

                  <input
                    type="date"
                    className="border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                  />

                </div>

                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                >
                  <option>Select Guests</option>
                  <option>1 - 5 Guests</option>
                  <option>6 - 10 Guests</option>
                  <option>11 - 20 Guests</option>
                  <option>20+ Guests</option>
                </select>

                <textarea
                  rows="5"
                  placeholder="Special Requests"
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#6B8E23] hover:bg-[#56721d] text-white py-4 rounded-xl font-medium transition"
                >
                  Request Booking
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Contact Strip */}

      <section className="py-16 bg-[#1B2F1B] text-white">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <div>
              <Phone
                size={34}
                className="mx-auto mb-4 text-[#C7A96B]"
              />
              <h4 className="font-semibold text-xl">
                Call Us
              </h4>
              <p className="text-gray-300 mt-2">
                +91 98765 43210
              </p>
            </div>

            <div>
              <Mail
                size={34}
                className="mx-auto mb-4 text-[#C7A96B]"
              />
              <h4 className="font-semibold text-xl">
                Email
              </h4>
              <p className="text-gray-300 mt-2">
                info@farmhouse.com
              </p>
            </div>

            <div>
              <MapPin
                size={34}
                className="mx-auto mb-4 text-[#C7A96B]"
              />
              <h4 className="font-semibold text-xl">
                Location
              </h4>
              <p className="text-gray-300 mt-2">
                Hyderabad, Telangana
              </p>
            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Booking;