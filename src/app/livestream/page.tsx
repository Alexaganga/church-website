"use client";

import { motion } from "framer-motion";
import { Video, Facebook, Youtube, Instagram, Twitter } from "lucide-react";

export default function LiveStream() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

      {/* Hero Section */}
      <section className="relative text-center py-16 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 via-yellow-400 to-red-500 bg-clip-text text-transparent"
        >
          Live Worship & Messages
        </motion.h1>
        <p className="mt-4 text-gray-300 text-lg">
          Join us online as we worship together and share God’s Word.
        </p>
      </section>

      {/* Live Video Player */}
      <section className="flex justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* "Live Now" Badge */}
          <span className="absolute top-4 left-4 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold animate-pulse flex items-center gap-2">
            <Video className="w-4 h-4" /> Live Now
          </span>

          {/* Replace the src with your YouTube/Facebook Live link */}
          <iframe
            className="w-full aspect-video"
            src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
            title="Church Live Stream"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </motion.div>
      </section>

      {/* Upcoming Events */}
      <section className="px-6 py-16 max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold mb-8"
        >
          📅 Upcoming Live Events
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Sunday Worship Service", date: "This Sunday, 10:00 AM" },
            { title: "Bible Study Night", date: "Wednesday, 7:00 PM" },
            { title: "Youth Fellowship", date: "Friday, 6:30 PM" },
          ].map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-300">{event.date}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Prayer */}
      <section className="bg-gradient-to-r from-pink-600 via-red-500 to-yellow-500 py-12 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold mb-4"
        >
          Need Prayer?
        </motion.h2>
        <p className="mb-6">Send us your prayer request and we’ll pray for you during the live service.</p>
        <a
          href="/prayers"
          className="bg-white text-pink-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-200 transition"
        >
          Submit Prayer Request
        </a>
      </section>

      {/* Social Media */}
      <footer className="py-12 text-center">
        <p className="mb-4 text-gray-300">📢 Share the stream and invite friends</p>
        <div className="flex justify-center gap-6 text-pink-400">
          <a href="https://facebook.com" target="_blank" className="hover:text-white transition">
            <Facebook className="w-8 h-8" />
          </a>
          <a href="https://youtube.com" target="_blank" className="hover:text-white transition">
            <Youtube className="w-8 h-8" />
          </a>
          <a href="https://instagram.com" target="_blank" className="hover:text-white transition">
            <Instagram className="w-8 h-8" />
          </a>
          <a href="https://twitter.com" target="_blank" className="hover:text-white transition">
            <Twitter className="w-8 h-8" />
          </a>
        </div>
      </footer>
    </main>
  );
}
