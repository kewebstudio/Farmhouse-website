import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import hero from "../assets/hero.png";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

const Contact = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section className="relative h-[60vh] flex items-center justify-center">

        <img
          src={hero}
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center text-white px-4">

          <h1 className="heading-font text-5xl md:text-7xl">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            We're here to help you plan the perfect farmhouse
            getaway, celebration or special event.
          </p>

        </div>

      </section>

      {/* Contact Section */}

      <section className="py-24 bg-[#F8F6F0]">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid lg:grid-cols-2 gap-14">

            {/* Contact Info */}

            <div>

              <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
                Get In Touch
              </span>

              <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-4 mb-6">
                We'd Love To Hear From You
              </h2>

              <p className="text-gray-600 leading-relaxed mb-10">
                Whether you're planning a weekend getaway,
                birthday celebration, family gathering or
                corporate retreat, our team is ready to help.
              </p>

              <div className="space-y-6">

                <div className="flex gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <Phone className="text-[#6B8E23]" size={28} />
                  <div>
                    <h4 className="font-semibold text-[#1B2F1B]">
                      Phone
                    </h4>
                    <p className="text-gray-600">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <Mail className="text-[#6B8E23]" size={28} />
                  <div>
                    <h4 className="font-semibold text-[#1B2F1B]">
                      Email
                    </h4>
                    <p className="text-gray-600">
                      info@farmhouse.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <MapPin className="text-[#6B8E23]" size={28} />
                  <div>
                    <h4 className="font-semibold text-[#1B2F1B]">
                      Address
                    </h4>
                    <p className="text-gray-600">
                      Hyderabad, Telangana, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <Clock className="text-[#6B8E23]" size={28} />
                  <div>
                    <h4 className="font-semibold text-[#1B2F1B]">
                      Working Hours
                    </h4>
                    <p className="text-gray-600">
                      Mon - Sun : 24 Hours
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Contact Form */}

            <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-xl">

              <h3 className="text-3xl font-semibold text-[#1B2F1B] mb-8">
                Send An Inquiry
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

                <textarea
                  rows="6"
                  placeholder="Tell us about your requirement..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#6B8E23]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#6B8E23] hover:bg-[#56721d] text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition"
                >
                  <Send size={18} />
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Map Section */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="text-center mb-10">

            <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
              Find Us
            </span>

            <h2 className="heading-font text-4xl md:text-5xl text-[#1B2F1B] mt-4">
              Visit Our Farmhouse
            </h2>

          </div>

          <div className="rounded-[32px] overflow-hidden shadow-xl">

            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=Hyderabad&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            />

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Contact;