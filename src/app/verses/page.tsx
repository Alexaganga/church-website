"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

const verses = [
  {
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    ref: "Jeremiah 29:11",
    encouragement: "Trust that God’s plan is greater than your fears.",
  },
  {
    text: "The Lord is my shepherd; I shall not want.",
    ref: "Psalm 23:1",
    encouragement: "Rest in His guidance and provision.",
  },
  {
    text: "I can do all things through Christ who strengthens me.",
    ref: "Philippians 4:13",
    encouragement: "You are stronger than you think with Christ.",
  },
  {
    text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    ref: "Joshua 1:9",
    encouragement: "God’s presence is your greatest strength.",
  },
  {
    text: "Come to me, all you who are weary and burdened, and I will give you rest.",
    ref: "Matthew 11:28",
    encouragement: "Let your soul find peace in Him.",
  },
];

export default function Page() {
  const [verse, setVerse] = useState(verses[0]);

  useEffect(() => {
    // Auto-rotate verse daily based on date
    const todayIndex = new Date().getDate() % verses.length;
    setVerse(verses[todayIndex]);
  }, []);

  const refreshVerse = () => {
    const random = verses[Math.floor(Math.random() * verses.length)];
    setVerse(random);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black flex items-center justify-center p-8">
      <motion.div
        className="max-w-2xl bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-10 text-center text-white border border-white/20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-extrabold mb-6 tracking-wide bg-gradient-to-r from-pink-400 to-yellow-300 bg-clip-text text-transparent">
          Daily Bible Verse
        </h1>

        <motion.p
          className="text-xl italic leading-relaxed mb-4"
          key={verse.text}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          "{verse.text}"
        </motion.p>

        <p className="text-lg font-semibold mb-4 text-pink-300">
          — {verse.ref}
        </p>

        <p className="text-base text-yellow-200 mb-6">
          {verse.encouragement}
        </p>

        <button
          onClick={refreshVerse}
          className="flex items-center gap-2 mx-auto px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold shadow-lg hover:scale-105 transition-transform"
        >
          <RefreshCw className="w-5 h-5" /> Refresh Verse
        </button>
      </motion.div>
    </div>
  );
}
    