import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import { experiences } from '../constants/data';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="experience" className="py-32 max-w-5xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Timeline" title="Professional Track Record" />

      <div className="relative border-l border-white/10 pl-6 md:pl-10 ml-4 space-y-16">
        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Timeline node node */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-purple-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <p className="text-sm text-purple-400 font-medium">{exp.company}</p>
              </div>
              <span className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-400 self-start md:self-auto">
                {exp.duration}
              </span>
            </div>

            <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed mb-4">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag, tIdx) => (
                <span key={tIdx} className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-white/5 text-gray-400 border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}