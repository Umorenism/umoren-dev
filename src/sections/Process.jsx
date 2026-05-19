import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import { processSteps } from '../constants/data';
import { motion } from 'framer-motion';

export default function Process() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Execution Framework" title="Development Workflow" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {processSteps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative p-2"
          >
            <div className="text-5xl font-black tracking-tighter bg-gradient-to-b from-white/10 to-transparent bg-clip-text text-transparent mb-4">
              {step.phase}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
            <p className="text-gray-400 text-xs font-light leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}