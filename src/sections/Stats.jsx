import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../constants/data';

export default function Stats() {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01] relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-2">
              {stat.value}
            </h3>
            <p className="text-xs md:text-sm text-gray-500 font-medium tracking-wide uppercase">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}