import { motion } from "framer-motion";

import {
  Tv,
  Wifi,
  Bell,
  Coffee,
  Bath,
  Waves,
  ParkingSquare,
  Droplets,
  Shirt,
} from "lucide-react";

const facilities = [
  { icon: Tv, title: "Big Screen TV" },
  { icon: Wifi, title: "Free Wifi" },
  { icon: Bell, title: "Room Service" },
  { icon: Coffee, title: "Coffee Maker" },
  { icon: Bath, title: "Tissue Box" },
  { icon: Waves, title: "Swimming Pool" },
  { icon: ParkingSquare, title: "Free Parking" },
  { icon: Droplets, title: "Toiletries" },
  { icon: Shirt, title: "Laundry Services" },
];

export default function FacilitiesIcons() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10">

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12">

        {facilities.map((item, i) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={i}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{
                scale: 1.08,
                y: -8,
              }}
              className="flex flex-col items-center justify-center text-center bg-white rounded-2xl shadow-lg py-10 px-6 cursor-pointer hover:shadow-2xl transition-all duration-500"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
              >
                <Icon className="w-12 h-12 text-cyan-600 mb-4" />
              </motion.div>

              <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                {item.title}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}