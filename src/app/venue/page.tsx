"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function VenuePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-center bg-gray-900 text-white">
        <Image
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
          alt="Church Venue"
          fill
          priority
          className="object-cover opacity-50"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 px-6"
        >
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
            Host Your Events With Us
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            From conferences and meetings to celebrations and community
            gatherings, our church offers versatile spaces equipped with modern
            amenities.
          </p>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-10 text-center"
        >
          {[
            {
              title: "Conference-Ready",
              text: "Spacious rooms with tables, chairs, and audio-visual support for business meetings and conferences.",
            },
            {
              title: "Celebrations",
              text: "Perfect setting for birthdays, anniversaries, and special gatherings with family and friends.",
            },
            {
              title: "Flexible Setups",
              text: "Choose from banquet, theater, or classroom layouts tailored to your event needs.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.text}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Gallery */}
      <section className="px-6 md:px-20 py-16 bg-blue-50">
        <h2 className="text-3xl font-extrabold text-center mb-10">
          Our Spaces
        </h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            "https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=80",
          ].map((src, i) => (
            <Image
              key={i}
              src={src}
              alt={`Venue ${i + 1}`}
              width={500}
              height={350}
              className="rounded-2xl shadow-md hover:scale-105 transition"
            />
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 md:px-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-10 rounded-3xl shadow-lg"
        >
          <h2 className="text-3xl font-bold mb-4">Book Your Venue Today</h2>
          <p className="mb-6 text-lg">
            Let us help you create unforgettable moments in our welcoming,
            well-equipped spaces.
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-full shadow hover:bg-gray-100 transition"
          >
            Reserve Now
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
