import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-tr from-purple-600/15 to-blue-600/10 blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -90, 60, 0],
          y: [0, 80, -60, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-indigo-600/10 to-pink-600/10 blur-[150px]"
      />
    </div>
  );
}