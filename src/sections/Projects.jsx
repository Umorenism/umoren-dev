import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import { projects } from '../constants/data';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Projects() {
  return (
    <section id="projects" className="py-32 max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Production Work" title="Featured Engineering Deployments" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel group rounded-2xl overflow-hidden flex flex-col h-full border border-white/5 hover:border-white/10 transition-colors"
          >
            {/* Image Wrap & Scale Anim */}
            <div className="h-48 overflow-hidden relative border-b border-white/5">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/80 to-transparent" />
            </div>

            {/* Project Copy Details */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Badges Container */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/10">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Trigger Matrix Callouts */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5 mt-auto text-sm font-semibold">
                <a href={project.live} className="flex items-center gap-1.5 text-white hover:text-blue-400 transition-colors">
                  Live View <FiExternalLink />
                </a>
                <a href={project.github} className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                  Codebase <FiGithub />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}