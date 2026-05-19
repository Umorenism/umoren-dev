import React from 'react';
import CustomCursor from './components/CustomCursor';
import FloatingOrbs from './components/FloatingOrbs';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Sections Layout Layers
import Hero from './sections/Hero';
import About from './sections/About';
import Stats from './sections/Stats';
import TechStack from './sections/TechStack';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Process from './sections/Process';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="relative bg-[#030014] text-gray-100 min-h-screen antialiased selection:bg-purple-500/30 overflow-x-hidden">
      {/* Interactive Micro UX Canvas Layer */}
      <CustomCursor />
      <ScrollProgress />
      <FloatingOrbs />
      
      {/* Structural Headers */}
      <Navbar />
      
      {/* System Sections Engine */}
      <main className="relative">
        <Hero />
        <About />
        <Stats />
        <TechStack />
        <Experience />
        <Projects />
        <Services />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      {/* Structural Footer */}
      <Footer />
    </div>
  );
}