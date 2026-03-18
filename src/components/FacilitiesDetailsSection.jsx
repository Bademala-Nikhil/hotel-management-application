import { motion } from "framer-motion";
import {
  Utensils,
  Bell,
  Waves,
  ParkingSquare,
  PartyPopper,
} from "lucide-react";

import img1 from "../assets/resort1.png";
import img2 from "../assets/f2.jpeg";
import img3 from "../assets/f3.jpeg";
import img4 from "../assets/f4.jpeg";
import img5 from "../assets/f5.jpeg";

const facilities = [
  {
    title: "Top Restaurants",
    icon: Utensils,
    text: "Our restaurant serves freshly cooked delicious dishes that celebrate regional flavors in cozy dining ambience.",
    image: img1,
  },
  {
    title: "Room Services",
    icon: Bell,
    text: "24/7 room service ensures guests enjoy comfort with dedicated hospitality and timely support.",
    image: img2,
  },
  {
    title: "Swimming Pool",
    icon: Waves,
    text: "Our swimming pool is designed for leisure and luxury, surrounded by peaceful resort atmosphere.",
    image: img3,
  },
  {
    title: "Free Parking",
    icon: ParkingSquare,
    text: "Large secure parking area ensures convenience and safety for every guest vehicle.",
    image: img4,
  },
  {
    title: "Events And Catering",
    icon: PartyPopper,
    text: "Perfect event halls for celebrations, meetings and catering with elegant setup.",
    image: img5,
  },
];

export default function FacilitiesDetailsSection() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto space-y-16">

        {facilities.map((item, i) => {
          const Icon = item.icon;

          return (
            <div
              key={i}
              className={`grid md:grid-cols-2 gap-10 items-center ${
                i % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >

              {/* IMAGE */}
              <motion.div
                initial={{
                  x: i % 2 === 0 ? -100 : 100,
                  opacity: 0,
                }}
                whileInView={{
                  x: 0,
                  opacity: 1,
                }}
                transition={{ duration: 1 }}
                whileHover={{ scale: 1.03 }}
                className={`${i % 2 !== 0 ? "md:order-2" : ""}`}
              >
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-[350px] object-cover rounded-2xl shadow-xl"
                />
              </motion.div>

              {/* TEXT */}
              <motion.div
                initial={{
                  x: i % 2 === 0 ? 100 : -100,
                  opacity: 0,
                }}
                whileInView={{
                  x: 0,
                  opacity: 1,
                }}
                transition={{ duration: 1 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-7 h-7 text-cyan-600" />
                  <h3 className="text-2xl font-bold text-cyan-700">
                    {item.title}
                  </h3>
                </div>

                <p className="text-gray-700 text-lg leading-8">
                  {item.text}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ delay: 0.3 }}
                  className="h-[2px] bg-cyan-500 mt-6"
                />
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}