import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";

import hero from "../assets/hero.png";
import room from "../assets/gallery/room.png";
import kitchen from "../assets/gallery/kitchen.png";
import lawn from "../assets/gallery/lawn.png";
import garden from "../assets/gallery/garden.png";
import lounge from "../assets/gallery/lounge.png";
import dining from "../assets/gallery/dining.png";
import parking from "../assets/gallery/parking.png";
import party from "../assets/gallery/party.png";

import {
  BedDouble,
  Trees,
  Sofa,
  UtensilsCrossed,
  Car,
  PartyPopper,
} from "lucide-react";

const Amenities = () => {
  const amenities = [
    {
      image: room,
      icon: <BedDouble size={28} />,
      title: "Luxury Rooms",
      desc: "Spacious and beautifully designed rooms offering comfort, privacy and relaxation.",
    },
    {
      image: kitchen,
      icon: <UtensilsCrossed size={28} />,
      title: "Modern Kitchen",
      desc: "Fully equipped kitchen with everything needed for a comfortable stay.",
    },
    {
      image: lawn,
      icon: <Trees size={28} />,
      title: "Open Lawn",
      desc: "Perfect for outdoor activities, celebrations and evening gatherings.",
    },
    {
      image: garden,
      icon: <Trees size={28} />,
      title: "Garden Area",
      desc: "Beautiful landscaped gardens surrounded by lush greenery.",
    },
    {
      image: lounge,
      icon: <Sofa size={28} />,
      title: "Lounge Area",
      desc: "Relax in stylish indoor spaces designed for comfort and leisure.",
    },
    {
      image: dining,
      icon: <UtensilsCrossed size={28} />,
      title: "Dining Experience",
      desc: "Elegant dining spaces for family meals and special occasions.",
    },
    {
      image: party,
      icon: <PartyPopper size={28} />,
      title: "Party Venue",
      desc: "Ideal setting for birthdays, events and memorable celebrations.",
    },
    {
      image: parking,
      icon: <Car size={28} />,
      title: "Ample Parking",
      desc: "Secure and spacious parking area for guests and visitors.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src={hero}
          alt="Amenities"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="heading-font text-5xl md:text-7xl">
            Premium Amenities
          </h1>

          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Designed to provide luxury, comfort and unforgettable experiences.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">

          <span className="text-[#6B8E23] uppercase tracking-[4px] font-medium">
            What We Offer
          </span>

          <h2 className="heading-font text-4xl md:text-6xl text-[#1B2F1B] mt-4">
            Exceptional Facilities
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Our farmhouse combines luxury, nature and convenience,
            offering everything needed for a relaxing getaway,
            family vacation or special celebration.
          </p>

        </div>
      </section>

      {/* Amenities Grid */}
      <section className="pb-24 bg-[#F8F6F0]">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {amenities.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">

                  <div className="text-[#6B8E23] mb-4">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-semibold text-[#1B2F1B] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>

                </div>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Extra Highlight */}
      <section className="py-20 bg-[#1B2F1B] text-white">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="grid md:grid-cols-3 gap-10 text-center">

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                10+
              </h3>
              <p className="mt-3">Luxury Facilities</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                500+
              </h3>
              <p className="mt-3">Happy Guests</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#C7A96B]">
                24/7
              </h3>
              <p className="mt-3">Guest Support</p>
            </div>

          </div>

        </div>

      </section>

      <CTA />
      <Footer />
    </>
  );
};

export default Amenities;