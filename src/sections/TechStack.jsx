import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import { techStack } from '../constants/data';
import { motion } from 'framer-motion';

export default function TechStack() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Ecosystem" title="Core Technology Matrix" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {techStack.map((tech, idx) => {
          const Icon = tech.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
              className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center gap-4 text-center cursor-default group"
            >
              <Icon className={`text-4xl ${tech.color} transition-transform duration-300 group-hover:scale-110`} />
              <span className="text-sm font-semibold text-gray-300">{tech.name}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}