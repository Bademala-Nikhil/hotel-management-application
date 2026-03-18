import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#031633] text-white py-20 px-6 md:px-10 overflow-hidden">
      <motion.div
        initial={{ y: 140, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
      >

        {/* HOTEL INFO */}
        <motion.div
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-cyan-400 cursor-pointer">
            Nani Hotel Rooms
          </h2>

          <p className="mt-4 text-gray-300 leading-8">
            Located in a peaceful environment offering luxury,
            comfort, and unforgettable hospitality.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6">

            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{
                  scale: 1.2,
                  y: -4,
                }}
                className="bg-cyan-500 p-3 rounded-full cursor-pointer"
              >
                <Icon size={18} />
              </motion.div>
            ))}

          </div>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>

          <ul className="space-y-3 text-gray-300">

            <li
              onClick={() => navigate("/facilities")}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Facilities
            </li>

            <li
              onClick={() => navigate("/gallery")}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Gallery
            </li>

            <li
              onClick={() => navigate("/rooms")}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Rooms
            </li>

            <li
              onClick={() => navigate("/contact")}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Contact
            </li>

          </ul>
        </motion.div>

        {/* ROOMS */}
        <motion.div
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="font-bold text-lg mb-4">Rooms</h3>

          <ul className="space-y-3 text-gray-300">

            <li
              onClick={() => navigate("/rooms")}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Super Deluxe Room
            </li>

            <li
              onClick={() => navigate("/rooms")}
              className="cursor-pointer hover:text-cyan-400 transition"
            >
              Common Room
            </li>

          </ul>
        </motion.div>

        {/* CONTACT */}
        <motion.div
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="font-bold text-lg mb-4">Stay In Touch</h3>

          <div className="space-y-4 text-gray-300">

            <div className="flex items-center gap-3">
              <Mail size={18} className="text-cyan-400" />
              info@nanihotel.com
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-cyan-400" />
              +91 9876543210
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-cyan-400" />
              Kathmandu, Nepal
            </div>

          </div>
        </motion.div>

      </motion.div>

      {/* COPYRIGHT */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-gray-400 mt-16 border-t border-gray-700 pt-8"
      >
        © 2026 Nani Hotel Rooms. All rights reserved.
      </motion.div>
    </footer>
  );
}