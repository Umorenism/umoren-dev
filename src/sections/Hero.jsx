import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiChevronRight, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center px-6 pt-32 overflow-hidden z-10">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Top Floating Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-purple-300 font-medium tracking-wide flex items-center gap-2 mb-8 shadow-inner"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for Senior Roles & Architecture Consulting
        </motion.div>

        {/* Core Animated Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[1.05] text-gradient mb-8"
        >
          Engineering Premium <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent text-glow-purple">
            Web Experiences
          </span>
        </motion.h1>

        {/* Description Subtext */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-xl text-gray-400 max-w-2xl font-light leading-relaxed mb-12"
        >
          I am a Senior Frontend Engineer specialized in building highly reactive, robust web assets with complex motion dynamics using React, Next.js, and clean software architecture patterns.
        </motion.p>

        {/* CTA Button Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-16"
        >
          <a href="#projects" className="px-8 py-4 rounded-xl bg-white text-black font-semibold text-sm tracking-wide hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group">
            View Projects 
            <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="px-8 py-4 rounded-xl glass-panel text-white font-semibold text-sm tracking-wide hover:bg-white/10 transition-colors flex items-center justify-center">
            Get In Touch
          </a>
        </motion.div>

        {/* Social Icons Link Matrix */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-6 text-xl text-gray-500"
        >
          <a href="https://github.com/Umorenism" className="hover:text-white transition-colors"><FiGithub /></a>
          <a href="https://www.linkedin.com/in/umoren-victor/" className="hover:text-white transition-colors"><FiLinkedin /></a>
          <a href="https://twitter.com/Umorenism" className="hover:text-white transition-colors"><FiTwitter /></a>
        </motion.div>

      </div>

      {/* Floating Section Bottom Arrow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-gray-500 text-xl">
          <FiArrowDown />
        </motion.div>
      </div>
    </section>
  );
}