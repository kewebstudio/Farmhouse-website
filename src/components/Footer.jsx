import { Phone, Mail, MapPin } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#1B2F1B] text-white">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">

        <div className="text-center">

          {/* Logo */}

          <img
            src={logo}
            alt="Farmhouse Logo"
            className="h-14 md:h-16 mx-auto mb-4"
          />

          {/* Description */}

          <p className="text-gray-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Experience luxury, comfort and nature in one unforgettable
            destination for family getaways, celebrations and retreats.
          </p>

          {/* Social Icons */}

          <div className="flex justify-center gap-3 mt-6">

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center"
            >
              <FaWhatsapp />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#FF0000] flex items-center justify-center"
            >
              <FaYoutube />
            </a>

          </div>

          {/* Contact Info */}

          <div className="mt-8 space-y-3 text-gray-300">

            <div className="flex items-center justify-center gap-2">
              <Phone
                size={16}
                className="text-[#C7A96B]"
              />
              <span className="text-sm">
                +91 98765 43210
              </span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <Mail
                size={16}
                className="text-[#C7A96B]"
              />
              <span className="text-sm">
                info@farmhouse.com
              </span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <MapPin
                size={16}
                className="text-[#C7A96B]"
              />
              <span className="text-sm">
                Hyderabad, Telangana
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-4 py-5 text-center">

          <p className="text-xs md:text-sm text-gray-400">
            © {new Date().getFullYear()} Farmhouse. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;