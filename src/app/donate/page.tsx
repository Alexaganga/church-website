"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Donate() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-gray-900 text-white p-6 relative overflow-hidden">
      {/* Glowing Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-white/20 z-10"
      >
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-extrabold text-center mb-4 bg-gradient-to-r from-pink-400 via-red-400 to-yellow-400 bg-clip-text text-transparent"
        >
          Support Our Ministry
        </motion.h1>
        <p className="text-center text-gray-300 mb-8">
          Your generous gift helps us spread love, hope, and faith to our community. ❤️
        </p>

        {/* Donation Form */}
        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Heart className="mx-auto text-pink-500 w-12 h-12 mb-4 animate-bounce" />
            <p className="text-green-400 text-lg font-semibold">
              Thank you for your donation! May you be richly blessed.
            </p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full border-none rounded-xl p-4 bg-gray-900/50 text-white focus:ring-2 focus:ring-pink-500 outline-none transition"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full border-none rounded-xl p-4 bg-gray-900/50 text-white focus:ring-2 focus:ring-pink-500 outline-none transition"
              required
            />
            <input
              type="number"
              name="amount"
              placeholder="Donation Amount ($)"
              className="w-full border-none rounded-xl p-4 bg-gray-900/50 text-white focus:ring-2 focus:ring-pink-500 outline-none transition"
              required
            />
            <textarea
              name="message"
              placeholder="Prayer or Message"
              className="w-full border-none rounded-xl p-4 bg-gray-900/50 text-white focus:ring-2 focus:ring-pink-500 outline-none transition h-28"
            ></textarea>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-pink-600 via-red-500 to-yellow-500 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-pink-500/50 transition"
            >
              Donate Securely
            </motion.button>
          </motion.form>
        )}

        {/* Secure Badge */}
        <div className="mt-6 text-center text-sm text-gray-400">
          🔒 100% Secure Donation — Your privacy is protected.
        </div>
      </motion.div>
    </main>
  );
}
