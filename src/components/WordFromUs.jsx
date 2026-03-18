import { motion } from "framer-motion";
import resortImg from "../assets/resorts.png";

export default function WordFromUs() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto bg-[#f7f7f7] rounded-3xl shadow-xl p-6 md:p-10"
      >
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.03 }}
            className="overflow-hidden rounded-2xl shadow-xl"
          >
            <img
              src={resortImg}
              alt="hotel"
              className="w-full h-[500px] object-cover rounded-2xl transition-all duration-700 hover:scale-105"
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ x: 140, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <motion.h2
              initial={{ x: 80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-black"
            >
              Word From Us
            </motion.h2>

            <motion.p
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-cyan-600 text-xl font-semibold"
            >
              NAMASTE!!!
            </motion.p>

            <motion.p
              initial={{ x: 120, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-600 leading-10 text-lg"
            >
              Nani Hotel Rooms welcomes you by offering a home-like ambience
              designed as a perfect destination for family comfort, relaxation,
              and luxury stay. Our hotel offers unforgettable hospitality,
              premium service, peaceful surroundings, and elegant experiences.
            </motion.p>

            <motion.div
              initial={{ x: 140, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-right text-gray-500 text-xl font-medium"
            >
              - Management Team
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}