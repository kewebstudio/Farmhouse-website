import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";

import hero from "../assets/hero.png";
import garden from "../assets/gallery/garden.png";
import lounge from "../assets/gallery/lounge.png";
import lawn from "../assets/gallery/lawn.png";

import {
  Trees,
  Waves,
  BedDouble,
  UtensilsCrossed,
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Waves size={28} />,
      title: "Luxury Experience",
      description:
        "Enjoy a premium farmhouse stay surrounded by nature.",
    },
    {
      icon: <BedDouble size={28} />,
      title: "Comfortable Rooms",
      description:
        "Elegant rooms designed for comfort and relaxation.",
    },
    {
      icon: <Trees size={28} />,
      title: "Beautiful Gardens",
      description:
        "Lush greenery and scenic outdoor spaces.",
    },
    {
      icon: <UtensilsCrossed size={28} />,
      title: "Dining & Events",
      description:
        "Perfect spaces for dining, celebrations and gatherings.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section className="relative h-[60vh] flex items-center justify-center">

        <img
          src={hero}
          alt="About Farmhouse"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="heading-font text-5xl md:text-7xl">
            About Our Farmhouse
          </h1>

          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            A perfect blend of luxury, comfort and nature.
          </p>
        </div>

      </section>

      {/* Story Section */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div>
              <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
                Our Story
              </span>

              <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-4 mb-6">
                Escape Into Nature
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                Our farmhouse was created to provide guests with
                an unforgettable escape from busy city life.
                Surrounded by greenery, open spaces and modern
                comforts, it offers a peaceful retreat for
                families, friends and celebrations.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Whether you're planning a relaxing weekend,
                birthday party, family gathering or corporate
                retreat, our farmhouse is designed to create
                memorable experiences.
              </p>
            </div>

            <div>
              <img
                src={garden}
                alt="Garden"
                className="rounded-[30px] shadow-xl"
              />
            </div>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="py-24 bg-[#F8F6F0]">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="text-center mb-16">

            <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
              Why Choose Us
            </span>

            <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-4">
              Luxury Meets Comfort
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-[30px] shadow-lg hover:shadow-2xl transition"
              >
                <div className="text-[#6B8E23] mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold text-[#1B2F1B] mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Image Showcase */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid md:grid-cols-2 gap-8">

            <img
              src={lounge}
              alt="Lounge"
              className="rounded-[30px] shadow-lg h-[400px] object-cover w-full"
            />

            <img
              src={lawn}
              alt="Lawn"
              className="rounded-[30px] shadow-lg h-[400px] object-cover w-full"
            />

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="py-20 bg-[#1B2F1B] text-white">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                500+
              </h3>
              <p className="mt-2">Happy Guests</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                10+
              </h3>
              <p className="mt-2">Luxury Amenities</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                24/7
              </h3>
              <p className="mt-2">Support</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                100%
              </h3>
              <p className="mt-2">Guest Satisfaction</p>
            </div>

          </div>

        </div>

      </section>

      <CTA />
      <Footer />
    </>
  );
};

export default About;