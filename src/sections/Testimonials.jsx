import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import GlassCard from '../components/Shared/GlassCard';
import { testimonials } from '../constants/data';

export default function Testimonials() {
  return (
    <section className="py-32 max-w-5xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Endorsements" title="What Global Operators Say" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t, idx) => (
          <GlassCard key={idx} className="bg-white/[0.01] flex flex-col justify-between">
            <p className="text-gray-300 font-light italic leading-relaxed text-sm md:text-base mb-8">
              "{t.quote}"
            </p>
            <div className="flex items-center gap-4">
              <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
              <div>
                <h4 className="text-sm font-bold text-white">{t.name}</h4>
                <p className="text-[11px] text-gray-500 font-medium">{t.role}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}