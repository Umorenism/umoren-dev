import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiTerminal } from 'react-icons/fi';
import { navigationLinks } from '../constants/data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'py-4 bg-[#030014]/70 backdrop-blur-md border-b border-white/5' : 'py-6 bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
         <a href="#home" className="flex items-center gap-2.5 text-xl font-black tracking-tight text-white group">
                      <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)] transform group-hover:rotate-6 transition-transform duration-300">
                        <FiTerminal className="text-white text-base" />
                        <div className="absolute inset-0 rounded-lg border border-white/20 animate-pulse" />
                      </div>
                      <span className="tracking-wider">
                        UMOREN<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">.DEV</span>
                      </span>
                    </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navigationLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a href="#contact" className="px-5 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-sm font-medium hover:bg-purple-500/20 text-white transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-2xl text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile System Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#030014]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden md:hidden shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navigationLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-gray-300 hover:text-white block"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}