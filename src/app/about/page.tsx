"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-400 via-red-500 to-purple-600 text-white">
      
      {/* Hero Section */}
      <section className="relative flex items-center justify-center h-[60vh]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            About Our Church
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed drop-shadow-sm">
            A place of faith, love, and community — rooted in Christ, reaching
            the world with hope and salvation.
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-6 drop-shadow-lg">Our Story</h2>
          <p className="text-white/90 leading-relaxed">
            Founded in faith and guided by the Word of God, our church has
            served as a sanctuary of worship and community for decades. From
            humble beginnings to a thriving family of believers, we’ve been
            blessed to see lives transformed and souls saved through Christ.
          </p>
        </motion.div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-yellow-50/20 px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold mb-4 text-white drop-shadow-md">Our Mission</h3>
            <p className="text-white/90 leading-relaxed">
              To love God, love people, and bring salvation to the world. We aim
              to be a guiding light in our community, nurturing spiritual growth
              and creating a welcoming place for everyone seeking faith and hope.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold mb-4 text-white drop-shadow-md">Our Values</h3>
            <ul className="space-y-3 text-white/90">
              <li>✨ Faith in Christ as our foundation</li>
              <li>🤝 Unity and love for one another</li>
              <li>🌍 Service to our community and beyond</li>
              <li>📖 Commitment to the Word of God</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-10 text-white drop-shadow-lg">Meet Our Leadership</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">
            <div className="bg-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition backdrop-blur-sm">
              <Image
                src="/pastor1.jpg"
                alt="Pastor John Doe"
                width={200}
                height={200}
                className="rounded-full mx-auto mb-4 object-cover border-4 border-white"
              />
              <h3 className="text-xl font-semibold text-white drop-shadow-md">Pastor John Doe</h3>
              <p className="text-white/80">Senior Pastor</p>
            </div>
            <div className="bg-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition backdrop-blur-sm">
              <Image
                src="/pastor2.jpg"
                alt="Pastor Jane Smith"
                width={200}
                height={200}
                className="rounded-full mx-auto mb-4 object-cover border-4 border-white"
              />
              <h3 className="text-xl font-semibold text-white drop-shadow-md">Pastor Jane Smith</h3>
              <p className="text-white/80">Associate Pastor</p>
            </div>
            <div className="bg-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition backdrop-blur-sm">
              <Image
                src="/pastor3.jpg"
                alt="Pastor Mark Lee"
                width={200}
                height={200}
                className="rounded-full mx-auto mb-4 object-cover border-4 border-white"
              />
              <h3 className="text-xl font-semibold text-white drop-shadow-md">Pastor Mark Lee</h3>
              <p className="text-white/80">Youth Pastor</p>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
