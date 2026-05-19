import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiPhone, FiTerminal, FiArrowUp } from 'react-icons/fi';
import { navigationLinks } from '../constants/data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#030014]/60 backdrop-blur-md pt-16 pb-8 overflow-hidden">
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Footer Infrastructure */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand System Identity */}
          <div className="md:col-span-2 space-y-4">
            {/* Custom Brand Logo */}
            <a href="#home" className="flex items-center gap-2.5 text-xl font-black tracking-tight text-white group">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)] transform group-hover:rotate-6 transition-transform duration-300">
                <FiTerminal className="text-white text-base" />
                <div className="absolute inset-0 rounded-lg border border-white/20 animate-pulse" />
              </div>
              <span className="tracking-wider">
                UMOREN<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">.DEV</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm font-light max-w-sm leading-relaxed">
              Engineering enterprise-tier frontend architectures, flawless micro-interactions, and high-performance layout systems for world-class digital brands.
            </p>
            
            {/* System Status Node */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Node Global Pipeline Operational
            </div>
          </div>

          {/* Column 2: Structural Link Array */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6">Navigation</h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-0 h-[1px] bg-purple-500 transition-all duration-300 group-hover:w-2" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Matrix Pipeline */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6">Connect Matrix</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="mailto:victormoren50@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-purple-500/10 border border-white/5 transition-colors">
                    <FiMail className="text-gray-400 group-hover:text-purple-400" />
                  </div>
                  <span className="truncate">victormoren50@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+2348130775942" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-blue-500/10 border border-white/5 transition-colors">
                    <FiPhone className="text-gray-400 group-hover:text-blue-400" />
                  </div>
                  <span>08130775942</span>
                </a>
              </li>
            </ul>

            {/* Dynamic Social Network Grid */}
            <div className="flex items-center gap-3 mt-6">
              {[['#', <FiGithub />], ['#', <FiLinkedin />], ['#', <FiTwitter />]].map((social, idx) => (
                <a 
                  key={idx} 
                  href={social[0]} 
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center border border-white/5 transition-all duration-300 text-sm hover:-translate-y-0.5"
                >
                  {social[1]}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Lower System Border Line */}
        <div className="h-[1px] w-full bg-white/5 mb-8" />

        {/* Bottom Legal Panel & Anchor Control */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] font-medium text-gray-500">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-center sm:text-left">
            <p>&copy; {new Date().getFullYear()} UMOREN.DEV. All production rights reserved.</p>
            <p className="hidden sm:block text-gray-700">|</p>
            <p className="tracking-wide text-gray-400">Engineered with React JSX, Tailwind CSS, & Framer Motion</p>
          </div>
          
          {/* Scroll Return Unit */}
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors group border border-white/5"
          >
            <span>Return to Top</span>
            <FiArrowUp className="transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}