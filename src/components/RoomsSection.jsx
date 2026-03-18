import { motion } from "framer-motion";
import { Users, Baby, Expand } from "lucide-react";
import { useNavigate } from "react-router-dom";

import room1 from "../assets/room1.png";
import room2 from "../assets/resort4.png";

export default function RoomsSection() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <motion.h2
          initial={{ y: 70, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold mb-12"
        >
          Our Rooms
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* LEFT BIG CARD */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate("/rooms")}
            className="relative rounded-3xl overflow-hidden shadow-xl cursor-pointer group"
          >
            <img
              src={room1}
              alt=""
              className="w-full h-[650px] object-cover transition-all duration-700 group-hover:scale-105"
            />

            {/* Badge */}
            <div className="absolute top-6 left-6 bg-yellow-400 text-black text-xs font-bold px-4 py-5 rounded-full shadow-lg">
              BREAKFAST <br /> INCLUDED
            </div>

            {/* Price */}
            <div className="absolute top-6 right-6 bg-white px-4 py-2 rounded-xl font-semibold shadow-md">
              Rs.4500/night
            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-3xl font-bold">Super Deluxe Room</h3>

              <div className="flex gap-4 mt-3 text-sm bg-black/40 px-4 py-2 rounded-lg">
                <span className="flex items-center gap-1">
                  <Users size={16} /> 2 Adults
                </span>

                <span className="flex items-center gap-1">
                  <Baby size={16} /> 1 Children
                </span>

                <span className="flex items-center gap-1">
                  <Expand size={16} /> 120 sq.ft
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate("/")}
            className="relative rounded-3xl overflow-hidden shadow-xl cursor-pointer group h-[320px]"
          >
            <img
              src={room2}
              alt=""
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            />

            {/* Price */}
            <div className="absolute top-6 right-6 bg-white px-4 py-2 rounded-xl font-semibold shadow-md">
              Rs.1500/person
            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-3xl font-bold">Common Room</h3>

              <div className="flex gap-4 mt-3 text-sm bg-black/40 px-4 py-2 rounded-lg">
                <span className="flex items-center gap-1">
                  <Users size={16} /> 4 Adults
                </span>

                <span className="flex items-center gap-1">
                  <Baby size={16} /> 0 Children
                </span>

                <span className="flex items-center gap-1">
                  <Expand size={16} /> 120 sq.ft
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}