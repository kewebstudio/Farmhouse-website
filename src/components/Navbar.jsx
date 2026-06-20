import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Amenities", path: "/amenities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Booking", path: "/booking" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#1B2F1B]/90 backdrop-blur-lg shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <div className="flex items-center justify-between">

            {/* Logo */}

            <Link to="/">
              <img
                src={logo}
                alt="Farmhouse Logo"
                className="h-14 md:h-16 object-contain"
              />
            </Link>

            {/* Desktop Menu */}

            <div className="hidden lg:flex items-center gap-8">

              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-medium transition ${
                      isActive
                        ? "text-[#C7A96B]"
                        : "text-white hover:text-[#C7A96B]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

            </div>

            {/* Desktop CTA */}

            <Link
              to="/booking"
              className="hidden lg:flex bg-[#6B8E23] hover:bg-[#56721d] text-white px-6 py-3 rounded-full transition duration-300"
            >
              Book Now
            </Link>

            {/* Mobile Menu Button */}

            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden text-white"
            >
              <Menu size={30} />
            </button>

          </div>

        </div>
      </nav>

      {/* Mobile Drawer */}

      <AnimatePresence>

        {isOpen && (
          <>
            {/* Overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />

            {/* Drawer */}

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 w-[85%] max-w-sm h-full bg-[#1B2F1B] z-50"
            >

              <div className="flex items-center justify-between p-6 border-b border-white/10">

                <img
                  src={logo}
                  alt="Logo"
                  className="h-12"
                />

                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white"
                >
                  <X size={28} />
                </button>

              </div>

              <div className="flex flex-col p-6 gap-6">

                {navLinks.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-lg font-medium transition ${
                        isActive
                          ? "text-[#C7A96B]"
                          : "text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}

                <Link
                  to="/booking"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 bg-[#6B8E23] hover:bg-[#56721d] text-white text-center py-3 rounded-full transition"
                >
                  Book Now
                </Link>

              </div>

            </motion.div>
          </>
        )}

      </AnimatePresence>
    </>
  );
};

export default Navbar;