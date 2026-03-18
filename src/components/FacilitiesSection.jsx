import { motion } from "framer-motion";
import { UtensilsCrossed, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import facilityImg from "../assets/facility.png";

export default function FacilitiesSection() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ x: -140, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.03 }}
          className="overflow-hidden rounded-3xl shadow-2xl"
        >
          <img
            src={facilityImg}
            alt=""
            className="w-full h-[520px] object-cover rounded-3xl transition-all duration-700 hover:scale-105"
          />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ x: 140, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <motion.p
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-700 font-medium"
          >
            We provide you the quality of
          </motion.p>

          {/* HEADLINE */}
          <motion.h2
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-3 text-4xl md:text-5xl font-bold"
          >
            <UtensilsCrossed className="text-cyan-500 w-10 h-10" />
            <span className="text-black border-b-4 border-cyan-500 pb-2">
              TOP RESTAURANTS
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-gray-600 text-lg leading-10"
          >
            Our restaurant offers dishes that celebrate rich flavors,
            premium ingredients, and warm hospitality in a luxury
            environment designed for memorable dining experiences.
          </motion.p>

          {/* BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#06b6d4",
              color: "#fff",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/facilities")}
            className="border-2 border-cyan-500 px-8 py-4 rounded-xl text-cyan-600 font-semibold flex items-center gap-2 transition-all duration-300 shadow-lg"
          >
            More Facilities
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}