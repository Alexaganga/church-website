"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Send } from "lucide-react";

export default function PrayersPage() {
  const [prayers, setPrayers] = useState([
    { name: "John D.", message: "Praying for healing and strength.", likes: 12 },
    { name: "Mary A.", message: "Praying for peace in my family.", likes: 8 },
    { name: "David K.", message: "Grateful for blessings, praying for guidance.", likes: 15 },
  ]);

  const [newPrayer, setNewPrayer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!newPrayer.trim()) return;
    setPrayers([{ name: "Anonymous", message: newPrayer, likes: 0 }, ...prayers]);
    setNewPrayer("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleLike = (index: number) => {
    const updated = [...prayers];
    updated[index].likes += 1;
    setPrayers(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-blue-100 flex flex-col items-center p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full"
      >
        <h1 className="text-4xl font-extrabold text-center text-purple-800 mb-4">
          🙏 Prayers & Blessings
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Share your prayer, read others’, and uplift our community with love and faith.
        </p>

        {/* Prayer Form */}
        <div className="bg-white shadow-xl rounded-2xl p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={newPrayer}
              onChange={(e) => setNewPrayer(e.target.value)}
              placeholder="Write your prayer request here..."
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700"
              rows={4}
            />
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 text-lg font-semibold shadow-md"
            >
              <Send size={20} /> Submit Prayer
            </button>
          </form>
          {submitted && (
            <p className="text-green-600 mt-4 text-center font-medium">
              ✅ Your prayer has been shared with the community.
            </p>
          )}
        </div>

        {/* Community Prayers */}
        <div className="space-y-4">
          {prayers.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-lg transition"
            >
              <p className="text-gray-800 text-lg italic">"{p.message}"</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-500">— {p.name}</span>
                <button
                  onClick={() => handleLike(idx)}
                  className="flex items-center gap-1 text-pink-600 hover:text-pink-700 transition"
                >
                  <Heart size={18} /> {p.likes}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
    