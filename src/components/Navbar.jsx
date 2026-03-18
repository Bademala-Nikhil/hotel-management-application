import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BedDouble } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Gallery", path: "/gallery" },
  { name: "Rooms", path: "/rooms" },
  { name: "Facilities", path: "/facilities" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ x: -120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full fixed top-0 left-0 z-50 bg-white/90 backdrop-blur-md shadow-lg"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">

        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="bg-cyan-500 p-2 rounded-full shadow-md">
            <BedDouble className="text-white w-6 h-6" />
          </div>

          <h1 className="text-xl md:text-2xl font-bold text-cyan-600 tracking-wide">
            Nani Hotel Rooms
          </h1>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -2, color: "#06b6d4" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(item.path)}
              className={`relative font-medium transition-all duration-300 ${
                location.pathname === item.path
                  ? "text-cyan-500"
                  : "text-gray-700"
              }`}
            >
              {item.name}

              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-500 transition-all duration-300 ${
                  location.pathname === item.path
                    ? "w-full"
                    : "w-0"
                }`}
              />
            </motion.button>
          ))}

          {/* Booking Button */}
          <motion.button
            whileHover={{
              scale: 1.08,
              backgroundColor: "#0891b2",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/booking")}
            className="bg-cyan-500 text-white px-6 py-2 rounded-full shadow-lg font-semibold transition-all duration-300"
          >
            Book Now
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="md:hidden bg-white shadow-lg px-6 py-6 space-y-5"
          >
            {navItems.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 8, color: "#06b6d4" }}
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                className={`cursor-pointer text-lg font-medium ${
                  location.pathname === item.path
                    ? "text-cyan-500"
                    : "text-gray-700"
                }`}
              >
                {item.name}
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                navigate("/booking");
                setMobileOpen(false);
              }}
              className="w-full bg-cyan-500 text-white py-3 rounded-full"
            >
              Book Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}