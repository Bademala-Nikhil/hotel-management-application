import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roomPrices = {
  Standard: 2500,
  Deluxe: 4500,
  Suite: 7000,
};

export default function BookingSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomType, setRoomType] = useState("Standard");
  const [guests, setGuests] = useState("1");
  const [payment, setPayment] = useState("Card");
  const [booked, setBooked] = useState(false);
  const [history, setHistory] = useState([]);

  const calculateDays = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 1;
  };

  const total = roomPrices[roomType] * calculateDays();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookingHistory")) || [];
    setHistory(saved);
  }, []);

  const handleBooking = () => {
    const newBooking = {
      name,
      roomType,
      guests,
      total,
      payment,
      checkIn,
      checkOut,
    };

    const updated = [...history, newBooking];
    setHistory(updated);

    localStorage.setItem("bookingHistory", JSON.stringify(updated));

    setBooked(true);
  };

  const cancelBooking = () => {
    setBooked(false);
  };

  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

        {/* FORM */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-4xl font-bold text-cyan-700 mb-8">
            Book Your Stay
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="Full Name"
              className="border p-4 rounded-xl"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Email"
              className="border p-4 rounded-xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="date"
              className="border p-4 rounded-xl"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />

            <input
              type="date"
              className="border p-4 rounded-xl"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />

            <select
              className="border p-4 rounded-xl"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            >
              <option>Standard</option>
              <option>Deluxe</option>
              <option>Suite</option>
            </select>

            <select
              className="border p-4 rounded-xl"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
            </select>

            <select
              className="border p-4 rounded-xl md:col-span-2"
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
            >
              <option>Card</option>
              <option>UPI</option>
              <option>Cash at Hotel</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            onClick={handleBooking}
            className="w-full mt-8 bg-cyan-600 text-white py-4 rounded-xl text-lg font-semibold"
          >
            Confirm Booking
          </motion.button>

          <AnimatePresence>
            {booked && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mt-6 bg-green-100 p-6 rounded-xl"
              >
                <h3 className="text-2xl font-bold text-green-700">
                  Booking Successful 🎉
                </h3>

                <button
                  onClick={cancelBooking}
                  className="mt-4 bg-red-500 text-white px-6 py-3 rounded-lg"
                >
                  Cancel Booking
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* SUMMARY */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="space-y-8"
        >

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-6 text-cyan-700">
              Booking Summary
            </h3>

            <div className="space-y-4 text-lg">
              <p>Room Type: {roomType}</p>
              <p>Guests: {guests}</p>
              <p>Days: {calculateDays()}</p>
              <p>Payment: {payment}</p>

              <p className="text-2xl font-bold text-green-600">
                ₹{total}
              </p>
            </div>
          </div>

          {/* HISTORY */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-cyan-700 mb-4">
              Booking History
            </h3>

            <div className="space-y-4 max-h-[300px] overflow-y-auto">
              {history.map((item, i) => (
                <div
                  key={i}
                  className="border p-4 rounded-xl"
                >
                  <p>{item.name}</p>
                  <p>{item.roomType}</p>
                  <p>₹{item.total}</p>
                </div>
              ))}
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}