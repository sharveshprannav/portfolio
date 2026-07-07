import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-[#050505] text-[#f3f4f6] font-sans antialiased min-h-screen selection:bg-[#4da8ff]/30 selection:text-white relative">
      
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
      
      {/* Navbar Integration */}
      <Navbar />

      {/* Main Core View Area */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      {/* Footer System */}
      <footer className="py-12 border-t border-[#1f3864]/25 bg-[#0a0a0a]/90 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-white tracking-wider flex items-center gap-1">
              <span className="text-[#4da8ff]">&#123;</span>
              <span>Sharveshprannav S</span>
              <span className="text-[#4da8ff]">&#125;</span>
            </p>
            <p className="text-xs text-gray-500 font-mono mt-1.5">
              Designed with React, Tailwind CSS v4, and React Three Fiber.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-2 text-xs md:text-sm font-mono text-gray-400">
            <p>© {currentYear} Sharveshprannav S. All Rights Reserved.</p>
            <a
              href="#hero"
              className="text-[#4da8ff] hover:text-white transition-colors self-start md:self-auto"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
