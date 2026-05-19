import React from 'react';
import SectionHeading from '../components/Shared/SectionHeading';
import GlassCard from '../components/Shared/GlassCard';

export default function About() {
  return (
    <section id="about" className="py-32 max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading subtitle="Introduction" title="About My Design Philosophy" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white mb-4">Bridging Pixel Artistry & Systems Engineering</h3>
          <p className="text-gray-400 font-light leading-relaxed mb-6">
            With over 8 years structural engineering frontend experience, I focus on constructing resilient, fast system configurations. I design scalable component architectures that translate directly to immersive digital layouts.
          </p>
          <p className="text-gray-400 font-light leading-relaxed">
            Whether migrating legacy code architectures to modern SSR pipelines or building fluid data visualizations, I drive strict code maintainability alongside award-winning micro-interactions.
          </p>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between bg-gradient-to-br from-purple-900/20 to-transparent">
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-purple-400 mb-2">Core Values</h4>
            <ul className="space-y-3 text-gray-300 font-medium text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"/> Pixel-Perfect Fidelity</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"/> 60FPS Fluid Transitions</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"/> Type Safety & Accessibility</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"/> Performance Optimization First</li>
            </ul>
          </div>
          <div className="pt-6 border-t border-white/5 mt-6">
            <p className="text-xs text-gray-500">Currently serving global teams remotely from my high-fidelity development lab.</p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}