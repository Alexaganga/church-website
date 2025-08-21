"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/church.jpeg" // your file in public folder
          alt="Church Background"
          fill
          className="object-cover object-center" // ensures HD and sexy positioning
          priority
        />
        <div className="absolute inset-0 bg-black/30" /> {/* subtle dark overlay */}
      </div>

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center w-full h-full px-6 text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 text-transparent bg-clip-text drop-shadow-xl">
            Welcome to Our Church
          </h1>
          <p className="text-lg md:text-xl mb-6 leading-relaxed text-gray-200">
            Join us in worship, community, and the celebration of faith.  
            Where hearts are healed, souls are lifted, and love is shared.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} className="inline-block">
            <Link
              href="/about"
              className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-300 transition"
            >
              Discover More
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <motion.footer
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="fixed bottom-0 left-0 w-full flex flex-col items-center text-center text-base text-gray-200 bg-black/40 backdrop-blur-md py-4"
      >
        <p className="font-medium">
          ✨ Our mission is to bring people closer to God through worship, service, and love.
        </p>
        <div className="flex gap-6 mt-2">
          <Link href="https://facebook.com" target="_blank" className="hover:scale-110 transition">
            <Facebook className="text-blue-600" size={24} />
          </Link>
          <Link href="https://twitter.com" target="_blank" className="hover:scale-110 transition">
            <Twitter className="text-sky-400" size={24} />
          </Link>
          <Link href="https://instagram.com" target="_blank" className="hover:scale-110 transition">
            <Instagram className="text-pink-500" size={24} />
          </Link>
          <Link href="https://youtube.com" target="_blank" className="hover:scale-110 transition">
            <Youtube className="text-red-600" size={24} />
          </Link>
        </div>
      </motion.footer>
    </main>
  );
}
