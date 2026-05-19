import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import GlassCard from '../components/Shared/GlassCard';
import { services } from '../constants/data';

export default function Services() {
  return (
    <section id="services" className="py-32 max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Capabilities" title="How I Can Accelerate Teams" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, idx) => {
          const Icon = service.icon;
          return (
            <GlassCard key={idx} className="flex flex-col justify-between h-full bg-white/[0.01]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xl text-purple-400 mb-6 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
                  <Icon />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-xs font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}