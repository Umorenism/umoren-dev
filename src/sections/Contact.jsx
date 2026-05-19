import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import GlassCard from '../components/Shared/GlassCard';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Integrated submission handler infrastructure
  };

  return (
    <section id="contact" className="py-32 max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Inquiries" title="Initiate Project Architecture" />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <GlassCard className="bg-gradient-to-br from-blue-900/10 to-transparent">
            <h3 className="text-lg font-bold text-white mb-6">Contact Matrix</h3>
            <div className="space-y-4 text-sm font-medium text-gray-400">
              <div className="flex items-center gap-3">
                <FiMail className="text-purple-400 text-lg" />
                <span>leader@frontend-engineering.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMapPin className="text-purple-400 text-lg" />
                <span>San Francisco, CA // Distributed Global</span>
              </div>
            </div>
          </GlassCard>

          <div className="p-6 rounded-2xl glass-panel text-xs text-gray-500 font-light leading-relaxed">
            Secure client encryption tokens applied dynamically. Custom contract proposals delivered within 48 continuous tracking operating cycles.
          </div>
        </div>

        {/* Form Interactive Input Frame */}
        <GlassCard className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2">Identifier/Name</label>
                <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors focus:ring-1 focus:ring-purple-500" />
              </div>
              <div>
                <label className="block text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2">Secure Electronic Mail</label>
                <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors focus:ring-1 focus:ring-purple-500" />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2">Transmission Message Payload</label>
              <textarea rows={5} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors focus:ring-1 focus:ring-purple-500 resize-none" />
            </div>
            <button type="submit" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-semibold text-sm tracking-wide text-white transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(147,51,234,0.3)]">
              Dispatch Payload <FiSend />
            </button>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}