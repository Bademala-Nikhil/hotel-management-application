import { motion } from "framer-motion";
import { Gem, MapPin, Users } from "lucide-react";

const data = [
  {
    icon: Gem,
    title: "Luxury Amenities",
    text: "Premium facilities designed for comfort.",
  },
  {
    icon: Users,
    title: "Special Offers",
    text: "Exclusive deals for our guests.",
  },
  {
    icon: MapPin,
    title: "Best Location",
    text: "Perfect central location.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-24 px-4 md:px-10 bg-[#f2f2f2]">

      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-16 text-cyan-700">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {data.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-2xl shadow-xl"
              >
                <Icon className="w-12 h-12 text-cyan-600 mx-auto mb-4" />

                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-700">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}