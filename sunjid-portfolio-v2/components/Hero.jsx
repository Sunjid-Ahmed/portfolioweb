'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-4xl md:text-6xl font-bold">Sunjid Ahmed Siyem</h1>
      <p className="mt-4 text-xl text-gray-500">Cyber Security Enthusiast</p>
      <a
        href="mailto:sunjidahmed1992@gmail.com"
        className="mt-6 inline-block px-6 py-3 border rounded"
      >
        Contact Me
      </a>
    </motion.section>
  );
}