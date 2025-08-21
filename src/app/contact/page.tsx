"use client";

import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent"
        >
          Get in Touch
        </motion.h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          We’d love to hear from you! Whether you have a question, need prayer, or just want to connect — reach out anytime.
        </p>
      </section>

      {/* Contact Card */}
      <section className="flex justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="bg-gray-800/60 backdrop-blur-md rounded-2xl shadow-2xl p-10 max-w-lg w-full border border-gray-700"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Contact Information</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-pink-500" />
              <a href="mailto:info@church.org" className="hover:underline">info@church.org</a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-green-500" />
              <a href="tel:+123456789" className="hover:underline">+123 456 789</a>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-blue-500" />
              <p>123 Faith Street, Holy City</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Social Media */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-8">Follow Us</h2>
        <div className="flex flex-wrap gap-6 justify-center text-gray-300">
          <a href="#" className="hover:text-blue-500 transition transform hover:scale-110">
            <Facebook size={36} />
          </a>
          <a href="#" className="hover:text-sky-400 transition transform hover:scale-110">
            <Twitter size={36} />
          </a>
          <a href="#" className="hover:text-pink-500 transition transform hover:scale-110">
            <Instagram size={36} />
          </a>
          <a href="#" className="hover:text-red-600 transition transform hover:scale-110">
            <Youtube size={36} />
          </a>
          <a href="#" className="hover:text-blue-600 transition transform hover:scale-110">
            <Linkedin size={36} />
          </a>
          <a href="#" className="hover:text-gray-400 transition transform hover:scale-110">
            <Github size={36} />
          </a>
          {/* TikTok icon removed because it's not available in lucide-react */}
        </div>
      </section>
    </main>
  );
}
