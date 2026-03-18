import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

import mapImg from "../assets/map.png";

export default function ContactSection() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto space-y-16">

        {/* TOP CONTACT AREA */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT CARD */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-cyan-700 text-white rounded-2xl shadow-xl p-10"
          >
            <h2 className="text-3xl font-bold mb-8">
              Nani Hotel Rooms
            </h2>

            <div className="space-y-6 text-lg">

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                info@nanihotel.com
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                +91 9876543210
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5" />
                Hyderabad, India
              </div>
            </div>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-10">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  className="bg-white/20 p-3 rounded-full cursor-pointer"
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-white rounded-2xl shadow-xl p-10"
          >
            <h2 className="text-3xl font-bold mb-8 text-cyan-700">
              Leave Your Message
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                placeholder="First Name"
                className="border p-4 rounded-lg"
              />
              <input
                placeholder="Last Name"
                className="border p-4 rounded-lg"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                placeholder="Email"
                className="border p-4 rounded-lg"
              />
              <input
                placeholder="Phone"
                className="border p-4 rounded-lg"
              />
            </div>

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full border p-4 rounded-lg mb-4"
            />

            <motion.button
              whileHover={{
                scale: 1.03,
                backgroundColor: "#0891b2",
              }}
              className="w-full bg-cyan-600 text-white py-4 rounded-xl font-semibold"
            >
              Submit
            </motion.button>
          </motion.div>
        </div>

        {/* MAP */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src={mapImg}
            alt=""
            className="w-full h-[450px] object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}